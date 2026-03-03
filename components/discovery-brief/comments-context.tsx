"use client"

import { createContext, useContext, useState, useCallback, useEffect } from "react"
import useSWR, { mutate as globalMutate } from "swr"
import { createClient } from "@/lib/supabase/client"

export interface Comment {
  id: string
  section_id: string
  author: string
  text: string
  created_at: string
  resolved: boolean
}

interface CommentsContextType {
  comments: Comment[]
  isLoading: boolean
  addComment: (sectionId: string, author: string, text: string) => Promise<void>
  resolveComment: (id: string) => Promise<void>
  deleteComment: (id: string) => Promise<void>
  getCommentsForSection: (sectionId: string) => Comment[]
  commentingSection: string | null
  setCommentingSection: (sectionId: string | null) => void
}

const CommentsContext = createContext<CommentsContextType | null>(null)

export function useComments() {
  const ctx = useContext(CommentsContext)
  if (!ctx) throw new Error("useComments must be used within CommentsProvider")
  return ctx
}

const COMMENTS_KEY = "brief-comments"

async function fetchComments(): Promise<Comment[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("brief_comments")
    .select("*")
    .order("created_at", { ascending: true })

  if (error) throw error
  return data ?? []
}

export function CommentsProvider({ children }: { children: React.ReactNode }) {
  const { data: comments = [], isLoading } = useSWR<Comment[]>(COMMENTS_KEY, fetchComments, {
    refreshInterval: 5000,
    revalidateOnFocus: true,
  })

  const [commentingSection, setCommentingSection] = useState<string | null>(null)

  const addComment = useCallback(
    async (sectionId: string, author: string, text: string) => {
      const supabase = createClient()
      const newComment: Partial<Comment> = {
        section_id: sectionId,
        author,
        text,
        resolved: false,
      }

      // Optimistic update
      const optimistic: Comment = {
        id: crypto.randomUUID(),
        section_id: sectionId,
        author,
        text,
        resolved: false,
        created_at: new Date().toISOString(),
      }

      await globalMutate(
        COMMENTS_KEY,
        async (current: Comment[] | undefined) => {
          const { data, error } = await supabase
            .from("brief_comments")
            .insert(newComment)
            .select()
            .single()

          if (error) throw error
          return [...(current ?? []), data]
        },
        {
          optimisticData: [...comments, optimistic],
          rollbackOnError: true,
          revalidate: false,
        }
      )
    },
    [comments]
  )

  const resolveComment = useCallback(
    async (id: string) => {
      const supabase = createClient()
      const target = comments.find((c) => c.id === id)
      if (!target) return

      await globalMutate(
        COMMENTS_KEY,
        async (current: Comment[] | undefined) => {
          const { error } = await supabase
            .from("brief_comments")
            .update({ resolved: !target.resolved })
            .eq("id", id)

          if (error) throw error
          return (current ?? []).map((c) =>
            c.id === id ? { ...c, resolved: !target.resolved } : c
          )
        },
        {
          optimisticData: comments.map((c) =>
            c.id === id ? { ...c, resolved: !target.resolved } : c
          ),
          rollbackOnError: true,
          revalidate: false,
        }
      )
    },
    [comments]
  )

  const deleteComment = useCallback(
    async (id: string) => {
      const supabase = createClient()

      await globalMutate(
        COMMENTS_KEY,
        async (current: Comment[] | undefined) => {
          const { error } = await supabase
            .from("brief_comments")
            .delete()
            .eq("id", id)

          if (error) throw error
          return (current ?? []).filter((c) => c.id !== id)
        },
        {
          optimisticData: comments.filter((c) => c.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      )
    },
    [comments]
  )

  const getCommentsForSection = useCallback(
    (sectionId: string) => comments.filter((c) => c.section_id === sectionId),
    [comments]
  )

  return (
    <CommentsContext.Provider
      value={{
        comments,
        isLoading,
        addComment,
        resolveComment,
        deleteComment,
        getCommentsForSection,
        commentingSection,
        setCommentingSection,
      }}
    >
      {children}
    </CommentsContext.Provider>
  )
}
