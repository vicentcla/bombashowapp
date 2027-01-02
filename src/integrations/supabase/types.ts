export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      arrangements: {
        Row: {
          created_at: string
          duration_seconds: number
          id: string
          sort_order: number
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_seconds?: number
          id?: string
          sort_order?: number
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          duration_seconds?: number
          id?: string
          sort_order?: number
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bolo_messages: {
        Row: {
          attendees: string[]
          clothing: string
          created_at: string
          created_by: string
          data: NonNullable<Json>
          day: string
          id: string
          location: string
          maps_url: string
          message: string
          template: string
          time: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attendees?: string[]
          clothing?: string
          created_at?: string
          created_by?: string
          data?: NonNullable<Json>
          day?: string
          id?: string
          location?: string
          maps_url?: string
          message?: string
          template?: string
          time?: string
          title: string
          updated_at?: string
        }
        Update: {
          attendees?: string[]
          clothing?: string
          created_at?: string
          created_by?: string
          data?: NonNullable<Json>
          day?: string
          id?: string
          location?: string
          maps_url?: string
          message?: string
          template?: string
          time?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bolos: {
        Row: {
          archived: boolean
          created_at: string
          created_by: string | null
          fecha: string | null
          id: string
          played_item_ids: string[]
          saved_at: string | null
          setlist_ids: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          created_at?: string
          created_by?: string | null
          fecha?: string | null
          id?: string
          played_item_ids?: string[]
          saved_at?: string | null
          setlist_ids?: string[]
          title: string
        }
        Update: {
          archived?: boolean
          created_at?: string
          created_by?: string | null
          fecha?: string | null
          id?: string
          played_item_ids?: string[]
          saved_at?: string | null
          setlist_ids?: string[]
          title?: string
        }
        Relationships: []
      }
      drive_folders: {
        Row: {
          created_at: string
          folder_id: string
          id: string
          instrument: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          folder_id: string
          id?: string
          instrument: string
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          folder_id?: string
          id?: string
          instrument?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      lyrics: {
        Row: {
          arrangement_id: string | null
          content: string
          created_at: string
          id: string
          kind: string
          plain_text: string
          street_song_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          arrangement_id?: string | null
          content?: string
          created_at?: string
          id?: string
          kind: string
          plain_text?: string
          street_song_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          arrangement_id?: string | null
          content?: string
          created_at?: string
          id?: string
          kind?: string
          plain_text?: string
          street_song_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lyrics_arrangement_id_fkey"
            columns: ["arrangement_id"]
            isOneToOne: false
            referencedRelation: "arrangements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lyrics_street_song_id_fkey"
            columns: ["street_song_id"]
            isOneToOne: false
            referencedRelation: "street_songs"
            referencedColumns: ["id"]
          },
        ]
      }
      notice_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          notice_id: string
          parent_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          notice_id: string
          parent_id?: string | null
          user_id?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          notice_id?: string
          parent_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notice_comments_notice_id_fkey"
            columns: ["notice_id"]
            isOneToOne: false
            referencedRelation: "notices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notice_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "notice_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      notice_likes: {
        Row: {
          comment_id: string | null
          created_at: string
          id: string
          notice_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id?: string | null
          created_at?: string
          id?: string
          notice_id?: string | null
          user_id?: string
        }
        Update: {
          comment_id?: string | null
          created_at?: string
          id?: string
          notice_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notice_likes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "notice_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notice_likes_notice_id_fkey"
            columns: ["notice_id"]
            isOneToOne: false
            referencedRelation: "notices"
            referencedColumns: ["id"]
          },
        ]
      }
      notices: {
        Row: {
          body: string
          created_at: string
          created_by: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          created_by?: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      play_events: {
        Row: {
          arrangement_id: string | null
          created_by: string | null
          id: string
          period_id: string | null
          played_at: string
          scope: string
          street_song_id: string | null
        }
        ComputedFields: never
        Insert: {
          arrangement_id?: string | null
          created_by?: string | null
          id?: string
          period_id?: string | null
          played_at?: string
          scope: string
          street_song_id?: string | null
        }
        Update: {
          arrangement_id?: string | null
          created_by?: string | null
          id?: string
          period_id?: string | null
          played_at?: string
          scope?: string
          street_song_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "play_events_arrangement_id_fkey"
            columns: ["arrangement_id"]
            isOneToOne: false
            referencedRelation: "arrangements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "play_events_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "reset_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "play_events_street_song_id_fkey"
            columns: ["street_song_id"]
            isOneToOne: false
            referencedRelation: "street_songs"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          onboarded_at: string | null
          status: string
          tab_order: string[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id: string
          onboarded_at?: string | null
          status?: string
          tab_order?: string[] | null
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          onboarded_at?: string | null
          status?: string
          tab_order?: string[] | null
        }
        Relationships: []
      }
      reportes_problemas: {
        Row: {
          creado_en: string
          diagnostico: NonNullable<Json>
          estado: string
          huella: string
          id: string
          resumen: string
          usuario_id: string
        }
        ComputedFields: never
        Insert: {
          creado_en?: string
          diagnostico: NonNullable<Json>
          estado?: string
          huella: string
          id: string
          resumen: string
          usuario_id: string
        }
        Update: {
          creado_en?: string
          diagnostico?: NonNullable<Json>
          estado?: string
          huella?: string
          id?: string
          resumen?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reportes_problemas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reset_periods: {
        Row: {
          ended_at: string | null
          id: string
          label: string | null
          scope: string
          started_at: string
        }
        ComputedFields: never
        Insert: {
          ended_at?: string | null
          id?: string
          label?: string | null
          scope: string
          started_at?: string
        }
        Update: {
          ended_at?: string | null
          id?: string
          label?: string | null
          scope?: string
          started_at?: string
        }
        Relationships: []
      }
      role_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      score_links: {
        Row: {
          arrangement_id: string
          created_at: string
          created_by: string | null
          file_id: string
          folder_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          arrangement_id: string
          created_at?: string
          created_by?: string | null
          file_id: string
          folder_id: string
          id?: string
        }
        Update: {
          arrangement_id?: string
          created_at?: string
          created_by?: string | null
          file_id?: string
          folder_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "score_links_arrangement_id_fkey"
            columns: ["arrangement_id"]
            isOneToOne: false
            referencedRelation: "arrangements"
            referencedColumns: ["id"]
          },
        ]
      }
      setlist_items: {
        Row: {
          arrangement_id: string | null
          created_at: string
          id: string
          manual_duration_seconds: number | null
          manual_title: string | null
          position: number
          setlist_id: string
        }
        ComputedFields: never
        Insert: {
          arrangement_id?: string | null
          created_at?: string
          id?: string
          manual_duration_seconds?: number | null
          manual_title?: string | null
          position?: number
          setlist_id: string
        }
        Update: {
          arrangement_id?: string | null
          created_at?: string
          id?: string
          manual_duration_seconds?: number | null
          manual_title?: string | null
          position?: number
          setlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "setlist_items_arrangement_id_fkey"
            columns: ["arrangement_id"]
            isOneToOne: false
            referencedRelation: "arrangements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "setlist_items_setlist_id_fkey"
            columns: ["setlist_id"]
            isOneToOne: false
            referencedRelation: "setlists"
            referencedColumns: ["id"]
          },
        ]
      }
      setlists: {
        Row: {
          created_at: string
          event_date: string | null
          id: string
          name: string
          notes: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_date?: string | null
          id?: string
          name: string
          notes?: string | null
          sort_order?: number
        }
        Update: {
          created_at?: string
          event_date?: string | null
          id?: string
          name?: string
          notes?: string | null
          sort_order?: number
        }
        Relationships: []
      }
      social_comments: {
        Row: {
          body: string
          created_at: string
          end_offset: number | null
          id: string
          post_id: string
          snippet: string
          start_offset: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          end_offset?: number | null
          id?: string
          post_id: string
          snippet?: string
          start_offset?: number | null
          user_id?: string
        }
        Update: {
          body?: string
          created_at?: string
          end_offset?: number | null
          id?: string
          post_id?: string
          snippet?: string
          start_offset?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "social_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      social_posts: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          network: string
          status: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          network?: string
          status?: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          network?: string
          status?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      social_templates: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          name: string
          network: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          name: string
          network?: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          network?: string
          updated_at?: string
        }
        Relationships: []
      }
      street_songs: {
        Row: {
          created_at: string
          id: string
          sort_order: number
          tags: string[]
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          sort_order?: number
          tags?: string[]
          title: string
        }
        Update: {
          created_at?: string
          id?: string
          sort_order?: number
          tags?: string[]
          title?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cerrar_bolo: { Args: { _bolo_id: string }; Returns: number }
      enviar_reporte_problema: {
        Args: { datos: Json; reporte_id: string }
        Returns: string
      }
      export_backup: { Args: Record<PropertyKey, never>; Returns: Json }
      get_master_password: { Args: Record<PropertyKey, never>; Returns: string }
      get_profile_email: { Args: { _user_id: string }; Returns: string }
      restore_backup: {
        Args: { clave: string; datos: Json }
        Returns: undefined
      }
      sanear_texto_reporte: {
        Args: { limite?: number; valor: string }
        Returns: string
      }
      sanitize_lyrics_html: { Args: { _html: string }; Returns: string }
      set_master_password: { Args: { nueva: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "miembro" | "superadmin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "miembro", "superadmin"],
    },
  },
} as const
