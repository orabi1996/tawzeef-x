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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          created_at: string
          details: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          user_id: string | null
          user_name: string | null
        }
        Insert: {
          action: string
          created_at?: string
          details?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      agencies: {
        Row: {
          city: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          id: string
          license_number: string | null
          logo_url: string | null
          name: string
          name_en: string | null
          notes: string | null
          owner_user_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          id?: string
          license_number?: string | null
          logo_url?: string | null
          name: string
          name_en?: string | null
          notes?: string | null
          owner_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          id?: string
          license_number?: string | null
          logo_url?: string | null
          name?: string
          name_en?: string | null
          notes?: string | null
          owner_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      agency_assignments: {
        Row: {
          agency_id: string
          assigned_by: string | null
          candidate_id: string | null
          company_id: string
          created_at: string
          id: string
          notes: string | null
          scope: string
          status: string
          updated_at: string
        }
        Insert: {
          agency_id: string
          assigned_by?: string | null
          candidate_id?: string | null
          company_id: string
          created_at?: string
          id?: string
          notes?: string | null
          scope?: string
          status?: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          assigned_by?: string | null
          candidate_id?: string | null
          company_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          scope?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_assignments_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_assignments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_case_documents: {
        Row: {
          candidate_id: string
          created_at: string
          file_name: string
          id: string
          kind: string
          storage_path: string
          uploaded_by: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          file_name: string
          id?: string
          kind: string
          storage_path: string
          uploaded_by: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          file_name?: string
          id?: string
          kind?: string
          storage_path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_case_documents_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "agency_cases"
            referencedColumns: ["candidate_id"]
          },
        ]
      }
      agency_case_events: {
        Row: {
          actor_user_id: string | null
          candidate_id: string
          created_at: string
          event_type: string
          from_stage: number | null
          id: string
          note: string | null
          to_stage: number | null
        }
        Insert: {
          actor_user_id?: string | null
          candidate_id: string
          created_at?: string
          event_type: string
          from_stage?: number | null
          id?: string
          note?: string | null
          to_stage?: number | null
        }
        Update: {
          actor_user_id?: string | null
          candidate_id?: string
          created_at?: string
          event_type?: string
          from_stage?: number | null
          id?: string
          note?: string | null
          to_stage?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "agency_case_events_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "agency_cases"
            referencedColumns: ["candidate_id"]
          },
        ]
      }
      agency_cases: {
        Row: {
          agency_id: string
          candidate_id: string
          company_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          stage_index: number
          status: string
          updated_at: string
        }
        Insert: {
          agency_id: string
          candidate_id: string
          company_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          stage_index?: number
          status?: string
          updated_at?: string
        }
        Update: {
          agency_id?: string
          candidate_id?: string
          company_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          stage_index?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_cases_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_cases_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: true
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_cases_company_candidate_fkey"
            columns: ["company_id", "candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "agency_cases_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_members: {
        Row: {
          agency_id: string
          id: string
          invited_by: string | null
          joined_at: string
          member_role: string
          user_id: string
        }
        Insert: {
          agency_id: string
          id?: string
          invited_by?: string | null
          joined_at?: string
          member_role?: string
          user_id: string
        }
        Update: {
          agency_id?: string
          id?: string
          invited_by?: string | null
          joined_at?: string
          member_role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_members_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_runs: {
        Row: {
          agent_name: string
          company_id: string
          created_at: string
          duration_ms: number | null
          executed_actions: Json
          id: string
          input_mode: string
          metrics: Json
          model_used: string | null
          prompt: string
          proposed_actions: Json
          status: string
          steps: Json
          summary: string
          updated_at: string
          user_id: string
        }
        Insert: {
          agent_name?: string
          company_id: string
          created_at?: string
          duration_ms?: number | null
          executed_actions?: Json
          id?: string
          input_mode?: string
          metrics?: Json
          model_used?: string | null
          prompt: string
          proposed_actions?: Json
          status?: string
          steps?: Json
          summary?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_name?: string
          company_id?: string
          created_at?: string
          duration_ms?: number | null
          executed_actions?: Json
          id?: string
          input_mode?: string
          metrics?: Json
          model_used?: string | null
          prompt?: string
          proposed_actions?: Json
          status?: string
          steps?: Json
          summary?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_runs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          ai_processing_consent_at: string | null
          ai_resume_excerpt: string | null
          company_id: string | null
          cover_letter: string | null
          created_at: string
          demo_video_url: string | null
          email: string
          experience: string | null
          id: string
          job_id: string
          license_expiry: string | null
          license_number: string | null
          name: string
          phone: string
          resume_url: string | null
          skills: string[] | null
          specialty: string | null
          status: string
          tracking_code: string | null
          university_degree: string | null
        }
        Insert: {
          ai_processing_consent_at?: string | null
          ai_resume_excerpt?: string | null
          company_id?: string | null
          cover_letter?: string | null
          created_at?: string
          demo_video_url?: string | null
          email: string
          experience?: string | null
          id?: string
          job_id: string
          license_expiry?: string | null
          license_number?: string | null
          name: string
          phone: string
          resume_url?: string | null
          skills?: string[] | null
          specialty?: string | null
          status?: string
          tracking_code?: string | null
          university_degree?: string | null
        }
        Update: {
          ai_processing_consent_at?: string | null
          ai_resume_excerpt?: string | null
          company_id?: string | null
          cover_letter?: string | null
          created_at?: string
          demo_video_url?: string | null
          email?: string
          experience?: string | null
          id?: string
          job_id?: string
          license_expiry?: string | null
          license_number?: string | null
          name?: string
          phone?: string
          resume_url?: string | null
          skills?: string[] | null
          specialty?: string | null
          status?: string
          tracking_code?: string | null
          university_degree?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_company_job_fkey"
            columns: ["company_id", "job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_chains: {
        Row: {
          badge: string | null
          company_id: string
          created_at: string
          created_by: string | null
          description: string
          entity_type: string
          id: string
          is_active: boolean
          is_auto_approve: boolean
          is_default: boolean
          name: string
          steps: Json
          updated_at: string
        }
        Insert: {
          badge?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          description?: string
          entity_type?: string
          id?: string
          is_active?: boolean
          is_auto_approve?: boolean
          is_default?: boolean
          name: string
          steps?: Json
          updated_at?: string
        }
        Update: {
          badge?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          description?: string
          entity_type?: string
          id?: string
          is_active?: boolean
          is_auto_approve?: boolean
          is_default?: boolean
          name?: string
          steps?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_chains_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      approval_requests: {
        Row: {
          chain_id: string | null
          chain_name: string | null
          company_id: string
          created_at: string
          current_step_index: number
          decided_at: string | null
          entity_id: string
          entity_title: string
          entity_type: string
          id: string
          metadata: Json
          requested_by: string
          status: string
          steps: Json
          updated_at: string
        }
        Insert: {
          chain_id?: string | null
          chain_name?: string | null
          company_id: string
          created_at?: string
          current_step_index?: number
          decided_at?: string | null
          entity_id: string
          entity_title?: string
          entity_type: string
          id?: string
          metadata?: Json
          requested_by: string
          status?: string
          steps?: Json
          updated_at?: string
        }
        Update: {
          chain_id?: string | null
          chain_name?: string | null
          company_id?: string
          created_at?: string
          current_step_index?: number
          decided_at?: string | null
          entity_id?: string
          entity_title?: string
          entity_type?: string
          id?: string
          metadata?: Json
          requested_by?: string
          status?: string
          steps?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_requests_chain_id_fkey"
            columns: ["chain_id"]
            isOneToOne: false
            referencedRelation: "approval_chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "approval_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_questions: {
        Row: {
          assessment_id: string
          created_at: string
          id: string
          points_override: number | null
          question_id: string
          sort_order: number
        }
        Insert: {
          assessment_id: string
          created_at?: string
          id?: string
          points_override?: number | null
          question_id: string
          sort_order?: number
        }
        Update: {
          assessment_id?: string
          created_at?: string
          id?: string
          points_override?: number | null
          question_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "question_bank"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_responses: {
        Row: {
          answers: Json
          assessment_id: string
          candidate_email: string
          candidate_id: string | null
          candidate_name: string
          completed_at: string | null
          created_at: string
          id: string
          max_score: number | null
          passing_score_snapshot: number | null
          percentage: number | null
          started_at: string
          status: string
          tab_switch_log: Json | null
          tab_switches: number | null
          total_score: number | null
        }
        Insert: {
          answers?: Json
          assessment_id: string
          candidate_email: string
          candidate_id?: string | null
          candidate_name: string
          completed_at?: string | null
          created_at?: string
          id?: string
          max_score?: number | null
          passing_score_snapshot?: number | null
          percentage?: number | null
          started_at?: string
          status?: string
          tab_switch_log?: Json | null
          tab_switches?: number | null
          total_score?: number | null
        }
        Update: {
          answers?: Json
          assessment_id?: string
          candidate_email?: string
          candidate_id?: string | null
          candidate_name?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          max_score?: number | null
          passing_score_snapshot?: number | null
          percentage?: number | null
          started_at?: string
          status?: string
          tab_switch_log?: Json | null
          tab_switches?: number | null
          total_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "assessment_responses_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_responses_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          allow_copy_paste: boolean
          company_id: string | null
          created_at: string
          description: string | null
          duration_minutes: number | null
          expires_at: string | null
          id: string
          is_active: boolean
          is_randomized: boolean
          job_id: string | null
          max_tab_switches: number
          passing_score: number | null
          show_result_immediately: boolean
          shuffle_options: boolean
          title: string
          token: string
          updated_at: string
          user_id: string
        }
        Insert: {
          allow_copy_paste?: boolean
          company_id?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          is_randomized?: boolean
          job_id?: string | null
          max_tab_switches?: number
          passing_score?: number | null
          show_result_immediately?: boolean
          shuffle_options?: boolean
          title: string
          token?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          allow_copy_paste?: boolean
          company_id?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          is_randomized?: boolean
          job_id?: string | null
          max_tab_switches?: number
          passing_score?: number | null
          show_result_immediately?: boolean
          shuffle_options?: boolean
          title?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          company_id: string | null
          created_at: string
          details: Json | null
          event_type: string
          id: string
          ip_address: string | null
          user_email: string | null
          user_id: string | null
        }
        Insert: {
          company_id?: string | null
          created_at?: string
          details?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string
          details?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_logs: {
        Row: {
          company_id: string
          entity_id: string | null
          event_id: string | null
          executed_at: string
          execution_details: Json
          id: string
          rule_id: string | null
          status: string
          trigger_event: string
        }
        Insert: {
          company_id: string
          entity_id?: string | null
          event_id?: string | null
          executed_at?: string
          execution_details?: Json
          id?: string
          rule_id?: string | null
          status?: string
          trigger_event: string
        }
        Update: {
          company_id?: string
          entity_id?: string | null
          event_id?: string | null
          executed_at?: string
          execution_details?: Json
          id?: string
          rule_id?: string | null
          status?: string
          trigger_event?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_logs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_logs_rule_scope_fkey"
            columns: ["company_id", "rule_id"]
            isOneToOne: false
            referencedRelation: "automation_rules"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      automation_outbound_queue: {
        Row: {
          action_index: number
          action_type: string
          attempt_count: number
          candidate_id: string | null
          company_id: string
          created_at: string
          id: string
          last_error: string | null
          locked_at: string | null
          log_id: string | null
          payload: Json
          processed_at: string | null
          rule_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          action_index?: number
          action_type: string
          attempt_count?: number
          candidate_id?: string | null
          company_id: string
          created_at?: string
          id?: string
          last_error?: string | null
          locked_at?: string | null
          log_id?: string | null
          payload?: Json
          processed_at?: string | null
          rule_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          action_index?: number
          action_type?: string
          attempt_count?: number
          candidate_id?: string | null
          company_id?: string
          created_at?: string
          id?: string
          last_error?: string | null
          locked_at?: string | null
          log_id?: string | null
          payload?: Json
          processed_at?: string | null
          rule_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_outbound_queue_candidate_scope_fkey"
            columns: ["company_id", "candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "automation_outbound_queue_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_outbound_queue_log_scope_fkey"
            columns: ["company_id", "log_id"]
            isOneToOne: false
            referencedRelation: "automation_logs"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "automation_outbound_queue_rule_scope_fkey"
            columns: ["company_id", "rule_id"]
            isOneToOne: false
            referencedRelation: "automation_rules"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      automation_rules: {
        Row: {
          actions: Json
          activated_at: string | null
          company_id: string
          conditions: Json
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          title: string
          trigger_event: string
          updated_at: string
        }
        Insert: {
          actions?: Json
          activated_at?: string | null
          company_id: string
          conditions?: Json
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          title: string
          trigger_event: string
          updated_at?: string
        }
        Update: {
          actions?: Json
          activated_at?: string | null
          company_id?: string
          conditions?: Json
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          title?: string
          trigger_event?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_rules_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          author_avatar: string | null
          author_name: string
          category: string | null
          content_ar: string
          content_en: string
          cover_image: string | null
          created_at: string
          created_by: string | null
          excerpt_ar: string | null
          excerpt_en: string | null
          id: string
          published: boolean
          published_at: string | null
          read_time_minutes: number | null
          slug: string
          title_ar: string
          title_en: string
          updated_at: string
        }
        Insert: {
          author_avatar?: string | null
          author_name?: string
          category?: string | null
          content_ar: string
          content_en: string
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          excerpt_ar?: string | null
          excerpt_en?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          read_time_minutes?: number | null
          slug: string
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          author_avatar?: string | null
          author_name?: string
          category?: string | null
          content_ar?: string
          content_en?: string
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          excerpt_ar?: string | null
          excerpt_en?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          read_time_minutes?: number | null
          slug?: string
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: []
      }
      calendar_sync_connections: {
        Row: {
          calendar_email: string | null
          company_id: string
          conflict_protection: boolean
          created_at: string
          external_feed_url: string | null
          id: string
          is_active: boolean
          last_synced_at: string | null
          provider: string
          sync_direction: string
          updated_at: string
          user_id: string
        }
        Insert: {
          calendar_email?: string | null
          company_id: string
          conflict_protection?: boolean
          created_at?: string
          external_feed_url?: string | null
          id?: string
          is_active?: boolean
          last_synced_at?: string | null
          provider: string
          sync_direction?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          calendar_email?: string | null
          company_id?: string
          conflict_protection?: boolean
          created_at?: string
          external_feed_url?: string | null
          id?: string
          is_active?: boolean
          last_synced_at?: string | null
          provider?: string
          sync_direction?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_sync_connections_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_checklist_items: {
        Row: {
          agency_id: string | null
          assigned_to_type: string | null
          assigned_to_user_id: string | null
          attachments: Json
          checklist_id: string
          completed_at: string | null
          completed_by: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          notes: string | null
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          agency_id?: string | null
          assigned_to_type?: string | null
          assigned_to_user_id?: string | null
          attachments?: Json
          checklist_id: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          agency_id?: string | null
          assigned_to_type?: string | null
          assigned_to_user_id?: string | null
          attachments?: Json
          checklist_id?: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_checklist_items_agency_id_fkey"
            columns: ["agency_id"]
            isOneToOne: false
            referencedRelation: "agencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_checklist_items_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "candidate_checklists"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_checklists: {
        Row: {
          candidate_id: string
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          sort_order: number
          status: string
          template_key: string | null
          title: string
          updated_at: string
        }
        Insert: {
          candidate_id: string
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          sort_order?: number
          status?: string
          template_key?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          sort_order?: number
          status?: string
          template_key?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_checklists_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_company_reviews: {
        Row: {
          candidate_id: string
          comment: string | null
          communication_rating: number | null
          company_id: string
          created_at: string
          fairness_rating: number | null
          id: string
          is_anonymous: boolean
          job_id: string | null
          overall_rating: number
          updated_at: string
        }
        Insert: {
          candidate_id: string
          comment?: string | null
          communication_rating?: number | null
          company_id: string
          created_at?: string
          fairness_rating?: number | null
          id?: string
          is_anonymous?: boolean
          job_id?: string | null
          overall_rating: number
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          comment?: string | null
          communication_rating?: number | null
          company_id?: string
          created_at?: string
          fairness_rating?: number | null
          id?: string
          is_anonymous?: boolean
          job_id?: string | null
          overall_rating?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_company_reviews_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: true
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_company_reviews_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_company_reviews_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_portal_recovery_limits: {
        Row: {
          attempts: number
          request_hash: string
          reset_at: string
        }
        Insert: {
          attempts: number
          request_hash: string
          reset_at: string
        }
        Update: {
          attempts?: number
          request_hash?: string
          reset_at?: string
        }
        Relationships: []
      }
      candidate_reviewer_assignments: {
        Row: {
          assigned_at: string
          candidate_id: string
          company_id: string
          reviewer_id: string
          rule_id: string | null
        }
        Insert: {
          assigned_at?: string
          candidate_id: string
          company_id: string
          reviewer_id: string
          rule_id?: string | null
        }
        Update: {
          assigned_at?: string
          candidate_id?: string
          company_id?: string
          reviewer_id?: string
          rule_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_reviewer_assignments_company_id_candidate_id_fkey"
            columns: ["company_id", "candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "candidate_reviewer_assignments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_reviewer_assignments_company_id_reviewer_id_fkey"
            columns: ["company_id", "reviewer_id"]
            isOneToOne: false
            referencedRelation: "company_members"
            referencedColumns: ["company_id", "user_id"]
          },
          {
            foreignKeyName: "candidate_reviewer_assignments_company_id_rule_id_fkey"
            columns: ["company_id", "rule_id"]
            isOneToOne: false
            referencedRelation: "automation_rules"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      candidate_scorecards: {
        Row: {
          candidate_id: string
          created_at: string
          criteria_scores: Json
          id: string
          notes: string | null
          rating: number
          reviewer_id: string
          reviewer_name: string
          stage_name: string | null
          updated_at: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          criteria_scores?: Json
          id?: string
          notes?: string | null
          rating: number
          reviewer_id: string
          reviewer_name: string
          stage_name?: string | null
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          criteria_scores?: Json
          id?: string
          notes?: string | null
          rating?: number
          reviewer_id?: string
          reviewer_name?: string
          stage_name?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_scorecards_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidates: {
        Row: {
          agency_id: string | null
          ai_evaluation: string | null
          ai_score: number | null
          company_id: string | null
          created_at: string
          demo_video_url: string | null
          education: string | null
          email: string | null
          embedding: Json | null
          embedding_text: string | null
          expected_salary: string | null
          experience: string | null
          id: string
          is_deferred: boolean | null
          job_id: string | null
          license_expiry: string | null
          license_number: string | null
          location: string | null
          name: string
          notes: string | null
          phone: string | null
          rating: number | null
          rejection_reason: string | null
          resume_url: string | null
          role: string | null
          skills: string[] | null
          source: string | null
          stage: string | null
          stage_entered_at: string | null
          status: string
          summary: string | null
          tracking_code: string | null
          university_degree: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          agency_id?: string | null
          ai_evaluation?: string | null
          ai_score?: number | null
          company_id?: string | null
          created_at?: string
          demo_video_url?: string | null
          education?: string | null
          email?: string | null
          embedding?: Json | null
          embedding_text?: string | null
          expected_salary?: string | null
          experience?: string | null
          id?: string
          is_deferred?: boolean | null
          job_id?: string | null
          license_expiry?: string | null
          license_number?: string | null
          location?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          rating?: number | null
          rejection_reason?: string | null
          resume_url?: string | null
          role?: string | null
          skills?: string[] | null
          source?: string | null
          stage?: string | null
          stage_entered_at?: string | null
          status?: string
          summary?: string | null
          tracking_code?: string | null
          university_degree?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          agency_id?: string | null
          ai_evaluation?: string | null
          ai_score?: number | null
          company_id?: string | null
          created_at?: string
          demo_video_url?: string | null
          education?: string | null
          email?: string | null
          embedding?: Json | null
          embedding_text?: string | null
          expected_salary?: string | null
          experience?: string | null
          id?: string
          is_deferred?: boolean | null
          job_id?: string | null
          license_expiry?: string | null
          license_number?: string | null
          location?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          rating?: number | null
          rejection_reason?: string | null
          resume_url?: string | null
          role?: string | null
          skills?: string[] | null
          source?: string | null
          stage?: string | null
          stage_entered_at?: string | null
          status?: string
          summary?: string | null
          tracking_code?: string | null
          university_degree?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidates_company_job_fkey"
            columns: ["company_id", "job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "candidates_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          metadata: Json | null
          role: string
          user_id: string
        }
        Insert: {
          content?: string
          conversation_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          user_id: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_templates: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          is_default: boolean
          items: Json
          key: string
          name_ar: string
          name_en: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_default?: boolean
          items?: Json
          key: string
          name_ar: string
          name_en: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          is_default?: boolean
          items?: Json
          key?: string
          name_ar?: string
          name_en?: string
          updated_at?: string
        }
        Relationships: []
      }
      companies: {
        Row: {
          brand_settings: Json | null
          city: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          e2e_encryption: boolean | null
          id: string
          industry: string | null
          is_platform_company: boolean | null
          logo_url: string | null
          manager_user_id: string | null
          name: string
          name_en: string | null
          notes: string | null
          offer_approval_policy: Json
          owner_user_id: string | null
          parent_company_id: string | null
          status: string
          updated_at: string
          website: string | null
        }
        Insert: {
          brand_settings?: Json | null
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          e2e_encryption?: boolean | null
          id?: string
          industry?: string | null
          is_platform_company?: boolean | null
          logo_url?: string | null
          manager_user_id?: string | null
          name: string
          name_en?: string | null
          notes?: string | null
          offer_approval_policy?: Json
          owner_user_id?: string | null
          parent_company_id?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          brand_settings?: Json | null
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          e2e_encryption?: boolean | null
          id?: string
          industry?: string | null
          is_platform_company?: boolean | null
          logo_url?: string | null
          manager_user_id?: string | null
          name?: string
          name_en?: string | null
          notes?: string | null
          offer_approval_policy?: Json
          owner_user_id?: string | null
          parent_company_id?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_parent_company_id_fkey"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_api_keys: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          name: string
          revoked_at: string | null
          scopes: string[]
          status: string
          updated_at: string
        }
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          revoked_at?: string | null
          scopes?: string[]
          status?: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          revoked_at?: string | null
          scopes?: string[]
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_api_keys_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_departments: {
        Row: {
          branch_name: string | null
          company_id: string
          cost_center: string | null
          created_at: string
          id: string
          is_active: boolean
          manager_user_id: string | null
          name: string
          updated_at: string
        }
        Insert: {
          branch_name?: string | null
          company_id: string
          cost_center?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          manager_user_id?: string | null
          name: string
          updated_at?: string
        }
        Update: {
          branch_name?: string | null
          company_id?: string
          cost_center?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          manager_user_id?: string | null
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_departments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_enterprise_settings: {
        Row: {
          company_id: string
          compliance_schedule: Json
          created_at: string
          encryption_policy: Json
          regional_settings: Json
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          company_id: string
          compliance_schedule?: Json
          created_at?: string
          encryption_policy?: Json
          regional_settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          company_id?: string
          compliance_schedule?: Json
          created_at?: string
          encryption_policy?: Json
          regional_settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_enterprise_settings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_invitations: {
        Row: {
          accepted_at: string | null
          branch_id: string | null
          company_id: string
          created_at: string
          declined_at: string | null
          email: string
          expires_at: string
          id: string
          invited_by: string | null
          member_role: string
          status: string
          token: string
          updated_at: string
        }
        Insert: {
          accepted_at?: string | null
          branch_id?: string | null
          company_id: string
          created_at?: string
          declined_at?: string | null
          email: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          member_role?: string
          status?: string
          token?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          branch_id?: string | null
          company_id?: string
          created_at?: string
          declined_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          member_role?: string
          status?: string
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_invitations_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_invoices: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          currency: string
          expires_at: string | null
          id: string
          invoice_number: string
          issued_by_user_id: string | null
          job_posts_limit: number
          plan_id: string
          plan_name_ar: string
          starts_at: string
          status: string
          subscription_id: string | null
        }
        Insert: {
          amount?: number
          company_id: string
          created_at?: string
          currency?: string
          expires_at?: string | null
          id?: string
          invoice_number: string
          issued_by_user_id?: string | null
          job_posts_limit?: number
          plan_id: string
          plan_name_ar: string
          starts_at?: string
          status?: string
          subscription_id?: string | null
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          currency?: string
          expires_at?: string | null
          id?: string
          invoice_number?: string
          issued_by_user_id?: string | null
          job_posts_limit?: number
          plan_id?: string
          plan_name_ar?: string
          starts_at?: string
          status?: string
          subscription_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_invoices_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_members: {
        Row: {
          company_id: string
          id: string
          invited_by: string | null
          joined_at: string
          member_role: string
          user_id: string
        }
        Insert: {
          company_id: string
          id?: string
          invited_by?: string | null
          joined_at?: string
          member_role?: string
          user_id: string
        }
        Update: {
          company_id?: string
          id?: string
          invited_by?: string | null
          joined_at?: string
          member_role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_members_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_registration_requests: {
        Row: {
          company_id: string | null
          company_name: string
          contact_email: string
          created_at: string
          id: string
          logo_url: string | null
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        Insert: {
          company_id?: string | null
          company_name: string
          contact_email: string
          created_at?: string
          id?: string
          logo_url?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          company_id?: string | null
          company_name?: string
          contact_email?: string
          created_at?: string
          id?: string
          logo_url?: string | null
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_registration_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_retention_policies: {
        Row: {
          audit_log_retention_days: number
          auto_anonymize_enabled: boolean
          candidate_retention_days: number
          company_id: string
          created_at: string
          id: string
          rejected_application_days: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          audit_log_retention_days?: number
          auto_anonymize_enabled?: boolean
          candidate_retention_days?: number
          company_id: string
          created_at?: string
          id?: string
          rejected_application_days?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          audit_log_retention_days?: number
          auto_anonymize_enabled?: boolean
          candidate_retention_days?: number
          company_id?: string
          created_at?: string
          id?: string
          rejected_application_days?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_retention_policies_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_subscriptions: {
        Row: {
          company_id: string
          created_at: string
          expires_at: string | null
          has_custom_limit: boolean
          id: string
          job_posts_limit: number
          job_posts_used: number
          plan_id: string
          starts_at: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          company_id: string
          created_at?: string
          expires_at?: string | null
          has_custom_limit?: boolean
          id?: string
          job_posts_limit?: number
          job_posts_used?: number
          plan_id: string
          starts_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          expires_at?: string | null
          has_custom_limit?: boolean
          id?: string
          job_posts_limit?: number
          job_posts_used?: number
          plan_id?: string
          starts_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_subscriptions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "subscription_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      converted_orders: {
        Row: {
          agency_fulfilled_count: number
          agency_id: string | null
          agency_name: string | null
          agency_quota: number
          basic_salary: number
          candidate_email: string | null
          candidate_id: string | null
          candidate_name: string
          candidate_national_id: string | null
          candidate_nationality: string | null
          candidate_phone: string | null
          company_id: string
          company_name: string | null
          contract_period_months: number
          created_at: string
          created_by: string | null
          created_by_user_id: string
          currency: string
          department: string | null
          documents_checklist: Json
          housing_allowance: number
          id: string
          job_id: string | null
          job_title: string
          joining_date: string | null
          notes: string | null
          offer_id: string | null
          onboarding_acknowledged_at: string | null
          onboarding_signature: string | null
          onboarding_token: string
          order_number: string
          order_type: string
          other_allowances: number
          probation_period_months: number
          required_document_kinds: string[]
          source_branch: string | null
          status: string
          target_branch: string | null
          total_salary: number | null
          transfer_reason: string | null
          transport_allowance: number
          updated_at: string
        }
        Insert: {
          agency_fulfilled_count?: number
          agency_id?: string | null
          agency_name?: string | null
          agency_quota?: number
          basic_salary?: number
          candidate_email?: string | null
          candidate_id?: string | null
          candidate_name: string
          candidate_national_id?: string | null
          candidate_nationality?: string | null
          candidate_phone?: string | null
          company_id: string
          company_name?: string | null
          contract_period_months?: number
          created_at?: string
          created_by?: string | null
          created_by_user_id?: string
          currency?: string
          department?: string | null
          documents_checklist?: Json
          housing_allowance?: number
          id?: string
          job_id?: string | null
          job_title: string
          joining_date?: string | null
          notes?: string | null
          offer_id?: string | null
          onboarding_acknowledged_at?: string | null
          onboarding_signature?: string | null
          onboarding_token?: string
          order_number: string
          order_type: string
          other_allowances?: number
          probation_period_months?: number
          required_document_kinds?: string[]
          source_branch?: string | null
          status?: string
          target_branch?: string | null
          total_salary?: number | null
          transfer_reason?: string | null
          transport_allowance?: number
          updated_at?: string
        }
        Update: {
          agency_fulfilled_count?: number
          agency_id?: string | null
          agency_name?: string | null
          agency_quota?: number
          basic_salary?: number
          candidate_email?: string | null
          candidate_id?: string | null
          candidate_name?: string
          candidate_national_id?: string | null
          candidate_nationality?: string | null
          candidate_phone?: string | null
          company_id?: string
          company_name?: string | null
          contract_period_months?: number
          created_at?: string
          created_by?: string | null
          created_by_user_id?: string
          currency?: string
          department?: string | null
          documents_checklist?: Json
          housing_allowance?: number
          id?: string
          job_id?: string | null
          job_title?: string
          joining_date?: string | null
          notes?: string | null
          offer_id?: string | null
          onboarding_acknowledged_at?: string | null
          onboarding_signature?: string | null
          onboarding_token?: string
          order_number?: string
          order_type?: string
          other_allowances?: number
          probation_period_months?: number
          required_document_kinds?: string[]
          source_branch?: string | null
          status?: string
          target_branch?: string | null
          total_salary?: number | null
          transfer_reason?: string | null
          transport_allowance?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "converted_orders_company_candidate_fkey"
            columns: ["company_id", "candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "converted_orders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "converted_orders_company_job_fkey"
            columns: ["company_id", "job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "converted_orders_company_offer_fkey"
            columns: ["company_id", "offer_id"]
            isOneToOne: false
            referencedRelation: "job_offers"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      custom_roles: {
        Row: {
          company_id: string
          created_at: string
          created_by: string
          description: string | null
          id: string
          name: string
          name_en: string | null
          permissions: Json
          updated_at: string
        }
        Insert: {
          company_id: string
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          name: string
          name_en?: string | null
          permissions?: Json
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          name?: string
          name_en?: string | null
          permissions?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "custom_roles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_requests: {
        Row: {
          admin_notes: string | null
          company_name: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          intent: string
          message: string
          phone: string | null
          preferred_date: string | null
          source_path: string | null
          status: string
          subject: string
          team_size: string | null
          updated_at: string
        }
        Insert: {
          admin_notes?: string | null
          company_name?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          intent?: string
          message: string
          phone?: string | null
          preferred_date?: string | null
          source_path?: string | null
          status?: string
          subject?: string
          team_size?: string | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          company_name?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          intent?: string
          message?: string
          phone?: string | null
          preferred_date?: string | null
          source_path?: string | null
          status?: string
          subject?: string
          team_size?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_settings: {
        Row: {
          config_type: string
          created_at: string
          id: string
          is_active: boolean
          sender_name: string
          smtp_host: string
          smtp_password: string
          smtp_port: number
          smtp_secure: boolean
          smtp_user: string
          updated_at: string
          user_id: string
        }
        Insert: {
          config_type?: string
          created_at?: string
          id?: string
          is_active?: boolean
          sender_name?: string
          smtp_host?: string
          smtp_password: string
          smtp_port?: number
          smtp_secure?: boolean
          smtp_user: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config_type?: string
          created_at?: string
          id?: string
          is_active?: boolean
          sender_name?: string
          smtp_host?: string
          smtp_password?: string
          smtp_port?: number
          smtp_secure?: boolean
          smtp_user?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          body_html: string
          category: string | null
          created_at: string
          id: string
          is_default: boolean | null
          name: string
          subject: string
          updated_at: string
          user_id: string
          variables: string[] | null
        }
        Insert: {
          body_html: string
          category?: string | null
          created_at?: string
          id?: string
          is_default?: boolean | null
          name: string
          subject: string
          updated_at?: string
          user_id: string
          variables?: string[] | null
        }
        Update: {
          body_html?: string
          category?: string | null
          created_at?: string
          id?: string
          is_default?: boolean | null
          name?: string
          subject?: string
          updated_at?: string
          user_id?: string
          variables?: string[] | null
        }
        Relationships: []
      }
      email_tracking: {
        Row: {
          candidate_email: string
          candidate_id: string | null
          created_at: string
          email_type: string
          id: string
          opened_at: string | null
          opened_count: number
          sent_at: string
          subject: string | null
          tracking_id: string
          user_id: string
        }
        Insert: {
          candidate_email: string
          candidate_id?: string | null
          created_at?: string
          email_type?: string
          id?: string
          opened_at?: string | null
          opened_count?: number
          sent_at?: string
          subject?: string | null
          tracking_id?: string
          user_id: string
        }
        Update: {
          candidate_email?: string
          candidate_id?: string | null
          created_at?: string
          email_type?: string
          id?: string
          opened_at?: string | null
          opened_count?: number
          sent_at?: string
          subject?: string | null
          tracking_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_tracking_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      google_indexing_logs: {
        Row: {
          action: string
          company_id: string | null
          created_at: string
          error: string | null
          id: string
          job_id: string | null
          response: Json | null
          status: string
          status_code: number | null
          url: string
        }
        Insert: {
          action: string
          company_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          job_id?: string | null
          response?: Json | null
          status: string
          status_code?: number | null
          url: string
        }
        Update: {
          action?: string
          company_id?: string | null
          created_at?: string
          error?: string | null
          id?: string
          job_id?: string | null
          response?: Json | null
          status?: string
          status_code?: number | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_indexing_logs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "google_indexing_logs_job_scope_fkey"
            columns: ["company_id", "job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      granular_permissions: {
        Row: {
          can_create: boolean
          can_delete: boolean
          can_edit: boolean
          can_read: boolean
          company_id: string
          department_scope: string[] | null
          field_restrictions: Json
          id: string
          module_key: string
          requires_approval: boolean
          role_key: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          can_create?: boolean
          can_delete?: boolean
          can_edit?: boolean
          can_read?: boolean
          company_id: string
          department_scope?: string[] | null
          field_restrictions?: Json
          id?: string
          module_key: string
          requires_approval?: boolean
          role_key: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          can_create?: boolean
          can_delete?: boolean
          can_edit?: boolean
          can_read?: boolean
          company_id?: string
          department_scope?: string[] | null
          field_restrictions?: Json
          id?: string
          module_key?: string
          requires_approval?: boolean
          role_key?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "granular_permissions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "granular_permissions_member_fkey"
            columns: ["company_id", "user_id"]
            isOneToOne: false
            referencedRelation: "company_members"
            referencedColumns: ["company_id", "user_id"]
          },
        ]
      }
      hiring_goals: {
        Row: {
          candidates_target: number
          created_at: string
          hire_target: number
          id: string
          interviews_target: number
          month: string
          offers_target: number
          updated_at: string
          user_id: string
        }
        Insert: {
          candidates_target?: number
          created_at?: string
          hire_target?: number
          id?: string
          interviews_target?: number
          month?: string
          offers_target?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          candidates_target?: number
          created_at?: string
          hire_target?: number
          id?: string
          interviews_target?: number
          month?: string
          offers_target?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      hiring_pipelines: {
        Row: {
          color: string
          company_id: string
          created_at: string
          department: string
          description: string
          id: string
          is_active: boolean
          is_default: boolean
          name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          color?: string
          company_id: string
          created_at?: string
          department?: string
          description?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string
          company_id?: string
          created_at?: string
          department?: string
          description?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hiring_pipelines_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      interviews: {
        Row: {
          candidate_id: string | null
          candidate_name: string
          company_id: string | null
          created_at: string
          date: string
          duration_minutes: number
          id: string
          interviewer: string | null
          interviewer_id: string | null
          meeting_url: string | null
          notes: string | null
          outcome: string | null
          panel_interviewers: Json
          position: string
          rating: number | null
          recording_url: string | null
          reminder_count: number
          reminder_sent_at: string | null
          starts_at: string | null
          status: string
          time: string
          time_zone: string | null
          transcript: string | null
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          candidate_id?: string | null
          candidate_name: string
          company_id?: string | null
          created_at?: string
          date: string
          duration_minutes?: number
          id?: string
          interviewer?: string | null
          interviewer_id?: string | null
          meeting_url?: string | null
          notes?: string | null
          outcome?: string | null
          panel_interviewers?: Json
          position: string
          rating?: number | null
          recording_url?: string | null
          reminder_count?: number
          reminder_sent_at?: string | null
          starts_at?: string | null
          status?: string
          time: string
          time_zone?: string | null
          transcript?: string | null
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          candidate_id?: string | null
          candidate_name?: string
          company_id?: string | null
          created_at?: string
          date?: string
          duration_minutes?: number
          id?: string
          interviewer?: string | null
          interviewer_id?: string | null
          meeting_url?: string | null
          notes?: string | null
          outcome?: string | null
          panel_interviewers?: Json
          position?: string
          rating?: number | null
          recording_url?: string | null
          reminder_count?: number
          reminder_sent_at?: string | null
          starts_at?: string | null
          status?: string
          time?: string
          time_zone?: string | null
          transcript?: string | null
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "interviews_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interviews_company_candidate_fkey"
            columns: ["company_id", "candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string | null
          role: Database["public"]["Enums"]["app_role"]
          status: string
          token: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          token?: string
        }
        Relationships: []
      }
      job_offers: {
        Row: {
          additional_terms: string | null
          approval_notes: string | null
          approval_request_id: string | null
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          benefits: string[] | null
          candidate_counter_notes: string | null
          candidate_counter_salary: number | null
          candidate_id: string | null
          company_id: string | null
          created_at: string
          currency: string
          department: string | null
          expires_at: string | null
          id: string
          job_id: string | null
          negotiation_history: Json
          negotiation_status: string
          offer_type: string
          position: string
          reminder_count: number
          reminder_sent_at: string | null
          response_date: string | null
          response_notes: string | null
          salary: number
          sent_at: string | null
          signature_url: string | null
          signed_at: string | null
          signer_name: string | null
          start_date: string | null
          status: string
          template_key: string | null
          token: string
          updated_at: string
          user_id: string
          viewed_at: string | null
        }
        Insert: {
          additional_terms?: string | null
          approval_notes?: string | null
          approval_request_id?: string | null
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          benefits?: string[] | null
          candidate_counter_notes?: string | null
          candidate_counter_salary?: number | null
          candidate_id?: string | null
          company_id?: string | null
          created_at?: string
          currency?: string
          department?: string | null
          expires_at?: string | null
          id?: string
          job_id?: string | null
          negotiation_history?: Json
          negotiation_status?: string
          offer_type?: string
          position: string
          reminder_count?: number
          reminder_sent_at?: string | null
          response_date?: string | null
          response_notes?: string | null
          salary: number
          sent_at?: string | null
          signature_url?: string | null
          signed_at?: string | null
          signer_name?: string | null
          start_date?: string | null
          status?: string
          template_key?: string | null
          token?: string
          updated_at?: string
          user_id: string
          viewed_at?: string | null
        }
        Update: {
          additional_terms?: string | null
          approval_notes?: string | null
          approval_request_id?: string | null
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          benefits?: string[] | null
          candidate_counter_notes?: string | null
          candidate_counter_salary?: number | null
          candidate_id?: string | null
          company_id?: string | null
          created_at?: string
          currency?: string
          department?: string | null
          expires_at?: string | null
          id?: string
          job_id?: string | null
          negotiation_history?: Json
          negotiation_status?: string
          offer_type?: string
          position?: string
          reminder_count?: number
          reminder_sent_at?: string | null
          response_date?: string | null
          response_notes?: string | null
          salary?: number
          sent_at?: string | null
          signature_url?: string | null
          signed_at?: string | null
          signer_name?: string | null
          start_date?: string | null
          status?: string
          template_key?: string | null
          token?: string
          updated_at?: string
          user_id?: string
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_offers_approval_request_id_fkey"
            columns: ["approval_request_id"]
            isOneToOne: false
            referencedRelation: "approval_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_offers_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_offers_company_candidate_fkey"
            columns: ["company_id", "candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "job_offers_company_job_fkey"
            columns: ["company_id", "job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "job_offers_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_requisitions: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          branch_name: string | null
          budget_max: number | null
          budget_min: number | null
          company_id: string
          created_at: string
          currency: string
          department_id: string | null
          employment_type: string
          headcount_filled: number
          headcount_requested: number
          id: string
          justification: string | null
          linked_job_id: string | null
          priority: string
          rejection_reason: string | null
          requested_by: string
          requirements: string | null
          status: string
          target_start_date: string | null
          title: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          branch_name?: string | null
          budget_max?: number | null
          budget_min?: number | null
          company_id: string
          created_at?: string
          currency?: string
          department_id?: string | null
          employment_type?: string
          headcount_filled?: number
          headcount_requested: number
          id?: string
          justification?: string | null
          linked_job_id?: string | null
          priority?: string
          rejection_reason?: string | null
          requested_by?: string
          requirements?: string | null
          status?: string
          target_start_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          branch_name?: string | null
          budget_max?: number | null
          budget_min?: number | null
          company_id?: string
          created_at?: string
          currency?: string
          department_id?: string | null
          employment_type?: string
          headcount_filled?: number
          headcount_requested?: number
          id?: string
          justification?: string | null
          linked_job_id?: string | null
          priority?: string
          rejection_reason?: string | null
          requested_by?: string
          requirements?: string | null
          status?: string
          target_start_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_requisitions_company_department_fkey"
            columns: ["company_id", "department_id"]
            isOneToOne: false
            referencedRelation: "company_departments"
            referencedColumns: ["company_id", "id"]
          },
          {
            foreignKeyName: "job_requisitions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_requisitions_company_job_fkey"
            columns: ["company_id", "linked_job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      jobs: {
        Row: {
          approval_chain: string | null
          approval_chain_id: string | null
          approval_status: string
          company_id: string | null
          created_at: string
          department: string
          description: string | null
          experience_level: string | null
          id: string
          is_public_board: boolean
          location: string
          pipeline_id: string | null
          qr_code_url: string | null
          requirements: string[] | null
          salary_max: number | null
          salary_min: number | null
          status: string
          title: string
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          approval_chain?: string | null
          approval_chain_id?: string | null
          approval_status?: string
          company_id?: string | null
          created_at?: string
          department: string
          description?: string | null
          experience_level?: string | null
          id?: string
          is_public_board?: boolean
          location: string
          pipeline_id?: string | null
          qr_code_url?: string | null
          requirements?: string[] | null
          salary_max?: number | null
          salary_min?: number | null
          status?: string
          title: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approval_chain?: string | null
          approval_chain_id?: string | null
          approval_status?: string
          company_id?: string | null
          created_at?: string
          department?: string
          description?: string | null
          experience_level?: string | null
          id?: string
          is_public_board?: boolean
          location?: string
          pipeline_id?: string | null
          qr_code_url?: string | null
          requirements?: string[] | null
          salary_max?: number | null
          salary_min?: number | null
          status?: string
          title?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_approval_chain_id_fkey"
            columns: ["approval_chain_id"]
            isOneToOne: false
            referencedRelation: "approval_chains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "jobs_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "hiring_pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      linkedin_deliveries: {
        Row: {
          created_at: string
          error_message: string | null
          event_type: string
          id: string
          payload: Json
          status: string
          status_code: number | null
          user_id: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          event_type: string
          id?: string
          payload?: Json
          status?: string
          status_code?: number | null
          user_id: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          event_type?: string
          id?: string
          payload?: Json
          status?: string
          status_code?: number | null
          user_id?: string
        }
        Relationships: []
      }
      linkedin_settings: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
          user_id: string
          zapier_webhook_url: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id: string
          zapier_webhook_url?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          user_id?: string
          zapier_webhook_url?: string
        }
        Relationships: []
      }
      login_otp_challenges: {
        Row: {
          attempts: number
          code_hash: string
          consumed_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          user_id: string
        }
        Insert: {
          attempts?: number
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          email: string
          expires_at: string
          id?: string
          user_id: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_templates: {
        Row: {
          body_html: string
          company_id: string
          created_at: string
          id: string
          subject: string
          type: string
          updated_at: string
        }
        Insert: {
          body_html: string
          company_id: string
          created_at?: string
          id?: string
          subject: string
          type: string
          updated_at?: string
        }
        Update: {
          body_html?: string
          company_id?: string
          created_at?: string
          id?: string
          subject?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          description: string | null
          id: string
          read: boolean
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      order_onboarding_documents: {
        Row: {
          content_type: string
          created_at: string
          file_name: string
          file_size: number
          id: string
          kind: string
          order_id: string
          review_note: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          storage_path: string
        }
        Insert: {
          content_type: string
          created_at?: string
          file_name: string
          file_size: number
          id?: string
          kind: string
          order_id: string
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          storage_path: string
        }
        Update: {
          content_type?: string
          created_at?: string
          file_name?: string
          file_size?: number
          id?: string
          kind?: string
          order_id?: string
          review_note?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_onboarding_documents_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "converted_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      password_policies: {
        Row: {
          created_at: string
          min_length: number
          require_lowercase: boolean
          require_numbers: boolean
          require_special: boolean
          require_uppercase: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          min_length?: number
          require_lowercase?: boolean
          require_numbers?: boolean
          require_special?: boolean
          require_uppercase?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          min_length?: number
          require_lowercase?: boolean
          require_numbers?: boolean
          require_special?: boolean
          require_uppercase?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      password_reset_tokens: {
        Row: {
          consumed_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          token_hash: string
          user_id: string
        }
        Insert: {
          consumed_at?: string | null
          created_at?: string
          email: string
          expires_at: string
          id?: string
          token_hash: string
          user_id: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          token_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      performance_evaluations: {
        Row: {
          comment: string | null
          communication: number
          created_at: string
          evalee_name: string
          evalee_name_en: string | null
          evalee_role: string
          evalee_role_en: string | null
          evalee_user_id: string | null
          id: string
          leadership: number
          productivity: number
          relationship: string
          reviewer_name: string
          reviewer_name_en: string | null
          teamwork: number
          technical: number
          updated_at: string
          user_id: string
        }
        Insert: {
          comment?: string | null
          communication: number
          created_at?: string
          evalee_name: string
          evalee_name_en?: string | null
          evalee_role: string
          evalee_role_en?: string | null
          evalee_user_id?: string | null
          id?: string
          leadership: number
          productivity: number
          relationship: string
          reviewer_name: string
          reviewer_name_en?: string | null
          teamwork: number
          technical: number
          updated_at?: string
          user_id: string
        }
        Update: {
          comment?: string | null
          communication?: number
          created_at?: string
          evalee_name?: string
          evalee_name_en?: string | null
          evalee_role?: string
          evalee_role_en?: string | null
          evalee_user_id?: string | null
          id?: string
          leadership?: number
          productivity?: number
          relationship?: string
          reviewer_name?: string
          reviewer_name_en?: string | null
          teamwork?: number
          technical?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      pipeline_stages: {
        Row: {
          assessment_id: string | null
          assigned_user_ids: string[] | null
          automation_rules: Json
          candidate_portal_label: string | null
          color: string
          company_id: string | null
          created_at: string
          hide_from_candidate: boolean
          icon: string
          id: string
          is_active: boolean
          is_default: boolean
          name: string
          pipeline_id: string | null
          scorecard_criteria: Json
          sla_hours: number | null
          sla_warning_pct: number
          sort_order: number
          stage_category: string
          transition_rules: Json
          updated_at: string
          user_id: string
          wip_limit: number
        }
        Insert: {
          assessment_id?: string | null
          assigned_user_ids?: string[] | null
          automation_rules?: Json
          candidate_portal_label?: string | null
          color?: string
          company_id?: string | null
          created_at?: string
          hide_from_candidate?: boolean
          icon?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          name: string
          pipeline_id?: string | null
          scorecard_criteria?: Json
          sla_hours?: number | null
          sla_warning_pct?: number
          sort_order?: number
          stage_category?: string
          transition_rules?: Json
          updated_at?: string
          user_id: string
          wip_limit?: number
        }
        Update: {
          assessment_id?: string | null
          assigned_user_ids?: string[] | null
          automation_rules?: Json
          candidate_portal_label?: string | null
          color?: string
          company_id?: string | null
          created_at?: string
          hide_from_candidate?: boolean
          icon?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          name?: string
          pipeline_id?: string | null
          scorecard_criteria?: Json
          sla_hours?: number | null
          sla_warning_pct?: number
          sort_order?: number
          stage_category?: string
          transition_rules?: Json
          updated_at?: string
          user_id?: string
          wip_limit?: number
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_stages_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_stages_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_stages_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "hiring_pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_sub_stages: {
        Row: {
          assignee_type: string | null
          checklist: Json | null
          company_id: string | null
          created_at: string
          description: string | null
          estimated_hours: number | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
          stage_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assignee_type?: string | null
          checklist?: Json | null
          company_id?: string | null
          created_at?: string
          description?: string | null
          estimated_hours?: number | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          stage_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assignee_type?: string | null
          checklist?: Json | null
          company_id?: string | null
          created_at?: string
          description?: string | null
          estimated_hours?: number | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          stage_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_sub_stages_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_sub_stages_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_templates: {
        Row: {
          category: string
          company_id: string
          created_at: string
          description: string
          id: string
          name: string
          stages: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: string
          company_id: string
          created_at?: string
          description?: string
          id?: string
          name: string
          stages?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          company_id?: string
          created_at?: string
          description?: string
          id?: string
          name?: string
          stages?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_contact_settings: {
        Row: {
          contact_email: string
          contact_phone: string
          hours_ar: string
          hours_en: string
          id: boolean
          location_ar: string
          location_en: string
          support_email: string
        }
        Insert: {
          contact_email: string
          contact_phone?: string
          hours_ar?: string
          hours_en?: string
          id?: boolean
          location_ar?: string
          location_en?: string
          support_email: string
        }
        Update: {
          contact_email?: string
          contact_phone?: string
          hours_ar?: string
          hours_en?: string
          id?: boolean
          location_ar?: string
          location_en?: string
          support_email?: string
        }
        Relationships: []
      }
      platform_roles: {
        Row: {
          created_at: string
          granted_by: string | null
          id: string
          role: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          granted_by?: string | null
          id?: string
          role: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          id?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_logo: string | null
          company_name: string | null
          created_at: string
          full_name: string | null
          id: string
          job_title: string | null
          role: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          company_logo?: string | null
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          job_title?: string | null
          role?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          company_logo?: string | null
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          job_title?: string | null
          role?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      question_bank: {
        Row: {
          category: string | null
          code_language: string | null
          company_id: string | null
          correct_answer: string | null
          created_at: string
          difficulty: Database["public"]["Enums"]["difficulty_level"]
          explanation: string | null
          id: string
          is_active: boolean
          job_id: string | null
          points: number
          question_text: string
          question_type: Database["public"]["Enums"]["question_type"]
          tags: string[]
          time_limit_seconds: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          category?: string | null
          code_language?: string | null
          company_id?: string | null
          correct_answer?: string | null
          created_at?: string
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          explanation?: string | null
          id?: string
          is_active?: boolean
          job_id?: string | null
          points?: number
          question_text: string
          question_type?: Database["public"]["Enums"]["question_type"]
          tags?: string[]
          time_limit_seconds?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          code_language?: string | null
          company_id?: string | null
          correct_answer?: string | null
          created_at?: string
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          explanation?: string | null
          id?: string
          is_active?: boolean
          job_id?: string | null
          points?: number
          question_text?: string
          question_type?: Database["public"]["Enums"]["question_type"]
          tags?: string[]
          time_limit_seconds?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_bank_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_bank_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      question_options: {
        Row: {
          created_at: string
          id: string
          is_correct: boolean
          option_text: string
          question_id: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          id?: string
          is_correct?: boolean
          option_text: string
          question_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_correct?: boolean
          option_text?: string
          question_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "question_options_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "question_bank"
            referencedColumns: ["id"]
          },
        ]
      }
      requisition_approvals: {
        Row: {
          approver_user_id: string
          company_id: string
          created_at: string
          decided_at: string | null
          decision: string
          id: string
          notes: string | null
          requisition_id: string
          step_order: number
        }
        Insert: {
          approver_user_id: string
          company_id: string
          created_at?: string
          decided_at?: string | null
          decision?: string
          id?: string
          notes?: string | null
          requisition_id: string
          step_order?: number
        }
        Update: {
          approver_user_id?: string
          company_id?: string
          created_at?: string
          decided_at?: string | null
          decision?: string
          id?: string
          notes?: string | null
          requisition_id?: string
          step_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "requisition_approvals_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requisition_approvals_company_requisition_fkey"
            columns: ["company_id", "requisition_id"]
            isOneToOne: false
            referencedRelation: "job_requisitions"
            referencedColumns: ["company_id", "id"]
          },
        ]
      }
      resume_archive_meta: {
        Row: {
          candidate_email: string | null
          company_id: string | null
          created_at: string
          folder: string
          id: string
          notes: string | null
          parsed_skills: string[]
          parsed_summary: string | null
          rating: number | null
          resume_url: string
          tags: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          candidate_email?: string | null
          company_id?: string | null
          created_at?: string
          folder?: string
          id?: string
          notes?: string | null
          parsed_skills?: string[]
          parsed_summary?: string | null
          rating?: number | null
          resume_url: string
          tags?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          candidate_email?: string | null
          company_id?: string | null
          created_at?: string
          folder?: string
          id?: string
          notes?: string | null
          parsed_skills?: string[]
          parsed_summary?: string | null
          rating?: number | null
          resume_url?: string
          tags?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "resume_archive_meta_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      resumes: {
        Row: {
          avatar_url: string | null
          certifications: Json | null
          created_at: string
          education: Json | null
          email: string | null
          experience: Json | null
          full_name: string
          id: string
          job_title: string | null
          languages: Json | null
          links: Json | null
          location: string | null
          phone: string | null
          skills: string[] | null
          summary: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          certifications?: Json | null
          created_at?: string
          education?: Json | null
          email?: string | null
          experience?: Json | null
          full_name?: string
          id?: string
          job_title?: string | null
          languages?: Json | null
          links?: Json | null
          location?: string | null
          phone?: string | null
          skills?: string[] | null
          summary?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          certifications?: Json | null
          created_at?: string
          education?: Json | null
          email?: string | null
          experience?: Json | null
          full_name?: string
          id?: string
          job_title?: string | null
          languages?: Json | null
          links?: Json | null
          location?: string | null
          phone?: string | null
          skills?: string[] | null
          summary?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      roadmap_tasks: {
        Row: {
          done: boolean
          id: string
          task_key: string
          updated_at: string
          user_id: string
        }
        Insert: {
          done?: boolean
          id?: string
          task_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          done?: boolean
          id?: string
          task_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          admin: boolean
          description: string | null
          id: string
          permission_key: string
          recruiter: boolean
          reviewer: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          admin?: boolean
          description?: string | null
          id?: string
          permission_key: string
          recruiter?: boolean
          reviewer?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          admin?: boolean
          description?: string | null
          id?: string
          permission_key?: string
          recruiter?: boolean
          reviewer?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      saved_filters: {
        Row: {
          created_at: string
          filters: Json
          id: string
          is_pinned: boolean
          name: string
          scope: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          filters?: Json
          id?: string
          is_pinned?: boolean
          name: string
          scope?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filters?: Json
          id?: string
          is_pinned?: boolean
          name?: string
          scope?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      scheduled_emails: {
        Row: {
          attachments: Json | null
          body_html: string
          created_at: string
          id: string
          scheduled_at: string
          sent_at: string | null
          status: string
          subject: string
          template_id: string | null
          to_email: string
          user_id: string
        }
        Insert: {
          attachments?: Json | null
          body_html: string
          created_at?: string
          id?: string
          scheduled_at: string
          sent_at?: string | null
          status?: string
          subject: string
          template_id?: string | null
          to_email: string
          user_id: string
        }
        Update: {
          attachments?: Json | null
          body_html?: string
          created_at?: string
          id?: string
          scheduled_at?: string
          sent_at?: string | null
          status?: string
          subject?: string
          template_id?: string | null
          to_email?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_emails_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      search_history: {
        Row: {
          created_at: string
          filters: Json | null
          id: string
          query: string
          result_count: number | null
          scope: string
          user_id: string
        }
        Insert: {
          created_at?: string
          filters?: Json | null
          id?: string
          query: string
          result_count?: number | null
          scope?: string
          user_id: string
        }
        Update: {
          created_at?: string
          filters?: Json | null
          id?: string
          query?: string
          result_count?: number | null
          scope?: string
          user_id?: string
        }
        Relationships: []
      }
      sla_escalation_logs: {
        Row: {
          candidate_id: string
          company_id: string
          elapsed_hours: number
          email_sent: boolean
          escalated_at: string
          id: string
          recipients_count: number
          severity: string
          sla_hours: number
          stage_name: string
        }
        Insert: {
          candidate_id: string
          company_id: string
          elapsed_hours?: number
          email_sent?: boolean
          escalated_at?: string
          id?: string
          recipients_count?: number
          severity: string
          sla_hours?: number
          stage_name: string
        }
        Update: {
          candidate_id?: string
          company_id?: string
          elapsed_hours?: number
          email_sent?: boolean
          escalated_at?: string
          id?: string
          recipients_count?: number
          severity?: string
          sla_hours?: number
          stage_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "sla_escalation_logs_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sla_escalation_logs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      stage_transitions: {
        Row: {
          candidate_id: string
          created_at: string
          from_stage: string | null
          id: string
          moved_by_name: string | null
          notes: string | null
          to_stage: string
          user_id: string
        }
        Insert: {
          candidate_id: string
          created_at?: string
          from_stage?: string | null
          id?: string
          moved_by_name?: string | null
          notes?: string | null
          to_stage: string
          user_id: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          from_stage?: string | null
          id?: string
          moved_by_name?: string | null
          notes?: string | null
          to_stage?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stage_transitions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_plans: {
        Row: {
          billing_period: string
          created_at: string
          currency: string
          description: string | null
          features: Json | null
          id: string
          is_active: boolean
          job_posts_limit: number
          name: string
          name_ar: string
          price: number
          sort_order: number
          updated_at: string
        }
        Insert: {
          billing_period?: string
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean
          job_posts_limit?: number
          name: string
          name_ar: string
          price?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          billing_period?: string
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean
          job_posts_limit?: number
          name?: string
          name_ar?: string
          price?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      subscription_upgrade_requests: {
        Row: {
          company_id: string
          created_at: string
          id: string
          notes: string | null
          requested_by_user_id: string | null
          status: string
          target_plan_id: string
          target_plan_name: string
          updated_at: string
        }
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          notes?: string | null
          requested_by_user_id?: string | null
          status?: string
          target_plan_id: string
          target_plan_name: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          requested_by_user_id?: string | null
          status?: string
          target_plan_id?: string
          target_plan_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_upgrade_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      talent_pool: {
        Row: {
          availability_status: string
          candidate_id: string
          company_id: string | null
          created_at: string
          id: string
          last_contacted_at: string | null
          notes: string | null
          priority: string
          source: string
          tags: string[] | null
          talent_category: string
          updated_at: string
          user_id: string
        }
        Insert: {
          availability_status?: string
          candidate_id: string
          company_id?: string | null
          created_at?: string
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          priority?: string
          source?: string
          tags?: string[] | null
          talent_category?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          availability_status?: string
          candidate_id?: string
          company_id?: string | null
          created_at?: string
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          priority?: string
          source?: string
          tags?: string[] | null
          talent_category?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "talent_pool_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "talent_pool_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          archived_at: string | null
          assignee: string
          assignee_en: string | null
          assignee_id: string | null
          blocked_reason: string
          candidate_id: string | null
          column_status: string
          comments: Json | null
          company_id: string | null
          completed_at: string | null
          completion_note: string
          created_at: string
          cycle_id: string | null
          description: string | null
          description_en: string | null
          due_date: string
          events: Json
          expected_outcome: string
          id: string
          job_id: string | null
          priority: string
          reviewer_id: string | null
          subtasks: Json | null
          tags: string[] | null
          title: string
          title_en: string | null
          updated_at: string
          user_id: string
          version: number
        }
        Insert: {
          archived_at?: string | null
          assignee: string
          assignee_en?: string | null
          assignee_id?: string | null
          blocked_reason?: string
          candidate_id?: string | null
          column_status?: string
          comments?: Json | null
          company_id?: string | null
          completed_at?: string | null
          completion_note?: string
          created_at?: string
          cycle_id?: string | null
          description?: string | null
          description_en?: string | null
          due_date: string
          events?: Json
          expected_outcome?: string
          id?: string
          job_id?: string | null
          priority?: string
          reviewer_id?: string | null
          subtasks?: Json | null
          tags?: string[] | null
          title: string
          title_en?: string | null
          updated_at?: string
          user_id: string
          version?: number
        }
        Update: {
          archived_at?: string | null
          assignee?: string
          assignee_en?: string | null
          assignee_id?: string | null
          blocked_reason?: string
          candidate_id?: string | null
          column_status?: string
          comments?: Json | null
          company_id?: string | null
          completed_at?: string | null
          completion_note?: string
          created_at?: string
          cycle_id?: string | null
          description?: string | null
          description_en?: string | null
          due_date?: string
          events?: Json
          expected_outcome?: string
          id?: string
          job_id?: string | null
          priority?: string
          reviewer_id?: string | null
          subtasks?: Json | null
          tags?: string[] | null
          title?: string
          title_en?: string | null
          updated_at?: string
          user_id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "tasks_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_database_registry: {
        Row: {
          company_id: string
          created_at: string
          database_ref: string | null
          error_code: string | null
          isolation_mode: string
          provisioning_state: string
          region: string | null
          schema_version: string | null
          updated_at: string
        }
        Insert: {
          company_id: string
          created_at?: string
          database_ref?: string | null
          error_code?: string | null
          isolation_mode?: string
          provisioning_state?: string
          region?: string | null
          schema_version?: string | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          database_ref?: string | null
          error_code?: string | null
          isolation_mode?: string
          provisioning_state?: string
          region?: string | null
          schema_version?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_database_registry_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_push_subscriptions: {
        Row: {
          auth_secret: string | null
          company_id: string | null
          created_at: string
          endpoint: string
          id: string
          is_active: boolean
          p256dh: string | null
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        Insert: {
          auth_secret?: string | null
          company_id?: string | null
          created_at?: string
          endpoint: string
          id?: string
          is_active?: boolean
          p256dh?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth_secret?: string | null
          company_id?: string | null
          created_at?: string
          endpoint?: string
          id?: string
          is_active?: boolean
          p256dh?: string | null
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_push_subscriptions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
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
      webhook_deliveries: {
        Row: {
          company_id: string | null
          created_at: string
          endpoint_id: string | null
          error_message: string | null
          event_type: string
          id: string
          payload: Json
          queue_id: string | null
          response_body: string | null
          rule_id: string | null
          status: string
          status_code: number | null
          user_id: string | null
        }
        Insert: {
          company_id?: string | null
          created_at?: string
          endpoint_id?: string | null
          error_message?: string | null
          event_type: string
          id?: string
          payload: Json
          queue_id?: string | null
          response_body?: string | null
          rule_id?: string | null
          status: string
          status_code?: number | null
          user_id?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string
          endpoint_id?: string | null
          error_message?: string | null
          event_type?: string
          id?: string
          payload?: Json
          queue_id?: string | null
          response_body?: string | null
          rule_id?: string | null
          status?: string
          status_code?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "webhook_deliveries_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_deliveries_endpoint_id_fkey"
            columns: ["endpoint_id"]
            isOneToOne: false
            referencedRelation: "webhook_endpoints"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhook_deliveries_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "automation_outbound_queue"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_endpoints: {
        Row: {
          created_at: string
          events: string[] | null
          id: string
          is_active: boolean | null
          name: string
          updated_at: string
          url: string
          user_id: string
        }
        Insert: {
          created_at?: string
          events?: string[] | null
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string
          url: string
          user_id: string
        }
        Update: {
          created_at?: string
          events?: string[] | null
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string
          url?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_company_invitation: { Args: { _token: string }; Returns: Json }
      acknowledge_order_onboarding: {
        Args: { _signature: string; _token: string }
        Returns: boolean
      }
      advance_agency_case: {
        Args: { p_candidate_id: string; p_next_stage: number; p_note?: string }
        Returns: {
          agency_id: string
          candidate_id: string
          company_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          stage_index: number
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "agency_cases"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      allow_candidate_recovery: {
        Args: { p_request_hash: string }
        Returns: boolean
      }
      apply_ai_evaluations: {
        Args: { _evaluations: Json; _response_id: string }
        Returns: Json
      }
      begin_assessment_attempt: {
        Args: { _token: string; _tracking_code: string }
        Returns: Json
      }
      build_approval_steps_for_job: {
        Args: { _chain_id: string; _chain_name: string; _company_id: string }
        Returns: Json
      }
      can_complete_company_onboarding: { Args: never; Returns: boolean }
      can_manage_company_retention: {
        Args: { _company_id: string }
        Returns: boolean
      }
      can_manage_converted_order: {
        Args: { _company_id: string }
        Returns: boolean
      }
      can_manage_notification_templates: {
        Args: { _company_id: string }
        Returns: boolean
      }
      can_view_agency_case: {
        Args: { p_agency_id: string; p_company_id: string }
        Returns: boolean
      }
      candidate_has_agency_access: {
        Args: { _candidate_id: string }
        Returns: boolean
      }
      candidate_interview_booking: {
        Args: { _action?: string; _slot_id?: string; _tracking_code: string }
        Returns: Json
      }
      claim_assessment_grading: {
        Args: { _access_token?: string; _response_id: string }
        Returns: Json
      }
      claim_automation_outbound_queue: {
        Args: { _company_id?: string; _limit?: number; _rule_id?: string }
        Returns: {
          action_index: number
          action_type: string
          attempt_count: number
          candidate_id: string | null
          company_id: string
          created_at: string
          id: string
          last_error: string | null
          locked_at: string | null
          log_id: string | null
          payload: Json
          processed_at: string | null
          rule_id: string | null
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "automation_outbound_queue"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      complete_assessment_grading: {
        Args: { _claim: string; _evaluations: Json; _response_id: string }
        Returns: Json
      }
      complete_automation_outbound_item: {
        Args: {
          _details?: Json
          _last_error?: string
          _queue_id: string
          _status: string
        }
        Returns: {
          action_index: number
          action_type: string
          attempt_count: number
          candidate_id: string | null
          company_id: string
          created_at: string
          id: string
          last_error: string | null
          locked_at: string | null
          log_id: string | null
          payload: Json
          processed_at: string | null
          rule_id: string | null
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "automation_outbound_queue"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      convert_requisition_to_job: {
        Args: { p_requisition_id: string }
        Returns: string
      }
      create_question_bank_item: {
        Args: { _children?: Json; _company: string; _item: Json; _kind: string }
        Returns: Json
      }
      decide_approval_request: {
        Args: { _comment?: string; _decision: string; _request_id: string }
        Returns: Json
      }
      decide_job_requisition: {
        Args: { p_decision: string; p_notes?: string; p_requisition_id: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          branch_name: string | null
          budget_max: number | null
          budget_min: number | null
          company_id: string
          created_at: string
          currency: string
          department_id: string | null
          employment_type: string
          headcount_filled: number
          headcount_requested: number
          id: string
          justification: string | null
          linked_job_id: string | null
          priority: string
          rejection_reason: string | null
          requested_by: string
          requirements: string | null
          status: string
          target_start_date: string | null
          title: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "job_requisitions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      decline_company_invitation: { Args: { _token: string }; Returns: Json }
      delete_company_permanently: {
        Args: { calling_user_id?: string; target_company_id: string }
        Returns: Json
      }
      enqueue_automation_outbound_action: {
        Args: {
          _action_index?: number
          _action_type?: string
          _candidate_id?: string
          _company_id: string
          _log_id?: string
          _payload?: Json
          _rule_id?: string
        }
        Returns: {
          action_index: number
          action_type: string
          attempt_count: number
          candidate_id: string | null
          company_id: string
          created_at: string
          id: string
          last_error: string | null
          locked_at: string | null
          log_id: string | null
          payload: Json
          processed_at: string | null
          rule_id: string | null
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "automation_outbound_queue"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      execute_company_data_retention: {
        Args: { _company_id: string; _dry_run?: boolean }
        Returns: Json
      }
      finish_assessment_attempt: {
        Args: {
          _access_token: string
          _answers: Json
          _response_id: string
          _tab_switch_log?: Json
          _tab_switches?: number
        }
        Returns: Json
      }
      get_assessment_for_candidate: { Args: { _token: string }; Returns: Json }
      get_assessment_result_delivery: {
        Args: { _response_id: string }
        Returns: Json
      }
      get_assessment_review_questions: {
        Args: { _response_id: string }
        Returns: Json
      }
      get_effective_company_role: {
        Args: { _company_id: string; _user_id: string }
        Returns: string
      }
      get_guest_visitor_logs: {
        Args: { limit_count?: number }
        Returns: {
          company_id: string | null
          created_at: string
          details: Json | null
          event_type: string
          id: string
          ip_address: string | null
          user_email: string | null
          user_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "audit_log"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_hiring_permissions: { Args: { _company: string }; Returns: Json }
      get_invitation_by_token: { Args: { _token: string }; Returns: Json }
      get_my_applicant_portal: { Args: never; Returns: Json }
      get_my_company_registration: { Args: never; Returns: Json }
      get_offer_by_token: {
        Args: { _token: string }
        Returns: {
          additional_terms: string | null
          approval_notes: string | null
          approval_request_id: string | null
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          benefits: string[] | null
          candidate_counter_notes: string | null
          candidate_counter_salary: number | null
          candidate_id: string | null
          company_id: string | null
          created_at: string
          currency: string
          department: string | null
          expires_at: string | null
          id: string
          job_id: string | null
          negotiation_history: Json
          negotiation_status: string
          offer_type: string
          position: string
          reminder_count: number
          reminder_sent_at: string | null
          response_date: string | null
          response_notes: string | null
          salary: number
          sent_at: string | null
          signature_url: string | null
          signed_at: string | null
          signer_name: string | null
          start_date: string | null
          status: string
          template_key: string | null
          token: string
          updated_at: string
          user_id: string
          viewed_at: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "job_offers"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_offer_portal_context: { Args: { _token: string }; Returns: Json }
      get_order_onboarding: { Args: { _token: string }; Returns: Json }
      get_platform_role: { Args: { _user_id: string }; Returns: string }
      get_public_job_by_id: {
        Args: { _job_id: string }
        Returns: {
          company_id: string
          created_at: string
          department: string
          description: string
          experience_level: string
          id: string
          location: string
          requirements: string[]
          salary_max: number
          salary_min: number
          status: string
          title: string
          type: string
        }[]
      }
      get_public_job_employer: {
        Args: { _job_id: string }
        Returns: {
          logo_url: string
          name: string
        }[]
      }
      get_public_joined_companies: {
        Args: never
        Returns: {
          logo_url: string
          name: string
        }[]
      }
      get_user_agencies: { Args: never; Returns: string[] }
      get_user_by_email_v1: {
        Args: { email_input: string }
        Returns: {
          email: string
          id: string
        }[]
      }
      get_user_companies: { Args: never; Returns: string[] }
      get_user_role: { Args: { _user_id: string }; Returns: string }
      has_agency_access: { Args: { _agency_id: string }; Returns: boolean }
      has_company_access: { Args: { _company_id: string }; Returns: boolean }
      has_hiring_permission: {
        Args: { _action: string; _company: string; _module: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_email_open_count: {
        Args: { _tracking_id: string }
        Returns: undefined
      }
      increment_job_posts_used: {
        Args: { _user_id: string }
        Returns: undefined
      }
      interview_slot_workflow: {
        Args: { _action: string; _company: string; _payload?: Json }
        Returns: Json
      }
      is_active_job_for_application: {
        Args: { _company_id: string; _job_id: string }
        Returns: boolean
      }
      is_company_owner: { Args: { _company_id: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin_user: { Args: never; Returns: boolean }
      log_guest_visit_event: {
        Args: { p_details: Json; p_event_type: string; p_ip?: string }
        Returns: string
      }
      migrate_stage_candidates: {
        Args: { _company_id: string; _from_stage: string; _to_stage: string }
        Returns: number
      }
      my_verified_applicant_email: { Args: never; Returns: string }
      performance360: {
        Args: { _action: string; _company_id: string; _payload?: Json }
        Returns: Json
      }
      register_agency_case_document: {
        Args: {
          p_candidate_id: string
          p_file_name: string
          p_kind: string
          p_storage_path: string
        }
        Returns: {
          candidate_id: string
          created_at: string
          file_name: string
          id: string
          kind: string
          storage_path: string
          uploaded_by: string
        }
        SetofOptions: {
          from: "*"
          to: "agency_case_documents"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      request_offer_negotiation: {
        Args: {
          _counter_notes?: string
          _counter_salary?: number
          _token: string
        }
        Returns: Json
      }
      respond_to_offer: {
        Args: {
          _response_notes?: string
          _signature_url?: string
          _status: string
          _token: string
        }
        Returns: boolean
      }
      resubmit_agency_case: {
        Args: { p_candidate_id: string; p_note?: string }
        Returns: {
          agency_id: string
          candidate_id: string
          company_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          stage_index: number
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "agency_cases"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      resubmit_job_for_approval: { Args: { _job_id: string }; Returns: string }
      review_agency_case: {
        Args: { p_candidate_id: string; p_decision: string; p_note?: string }
        Returns: {
          agency_id: string
          candidate_id: string
          company_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          stage_index: number
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "agency_cases"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      review_assessment_response: {
        Args: { _evaluations: Json; _response_id: string }
        Returns: Json
      }
      review_company_registration: {
        Args: { _decision: string; _note?: string; _request_id: string }
        Returns: string
      }
      review_order_onboarding_document: {
        Args: { _decision: string; _document_id: string; _note?: string }
        Returns: boolean
      }
      save_assessment_attempt: {
        Args: {
          _access_token: string
          _answers: Json
          _response_id: string
          _revision: number
        }
        Returns: Json
      }
      set_automation_rule_active: {
        Args: { _company_id: string; _is_active: boolean; _rule_id: string }
        Returns: {
          actions: Json
          activated_at: string | null
          company_id: string
          conditions: Json
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          title: string
          trigger_event: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "automation_rules"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      sign_and_accept_offer: {
        Args: {
          _response_notes?: string
          _signature_url: string
          _signer_name: string
          _token: string
        }
        Returns: boolean
      }
      start_assessment_response: {
        Args: { _email: string; _name: string; _token: string }
        Returns: string
      }
      submit_assessment_response: {
        Args: {
          _answers: Json
          _response_id: string
          _tab_switch_log?: Json
          _tab_switches?: number
        }
        Returns: Json
      }
      submit_job_requisition: {
        Args: { p_requisition_id: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          branch_name: string | null
          budget_max: number | null
          budget_min: number | null
          company_id: string
          created_at: string
          currency: string
          department_id: string | null
          employment_type: string
          headcount_filled: number
          headcount_requested: number
          id: string
          justification: string | null
          linked_job_id: string | null
          priority: string
          rejection_reason: string | null
          requested_by: string
          requirements: string | null
          status: string
          target_start_date: string | null
          title: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "job_requisitions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      submit_offer_for_approval: {
        Args: { _notes?: string; _offer_id: string }
        Returns: string
      }
      sync_plan_to_companies: {
        Args: { _overwrite_custom?: boolean; _plan_id: string }
        Returns: number
      }
      task_workflow: {
        Args: { _action: string; _company_id: string; _payload?: Json }
        Returns: Json
      }
      update_offer_approval_policy: {
        Args: { _company_id: string; _policy: Json }
        Returns: Json
      }
      update_question_bank_item: {
        Args: {
          _children?: Json
          _company: string
          _id: string
          _item: Json
          _kind: string
        }
        Returns: Json
      }
      validate_tenant_status: { Args: { _company_id?: string }; Returns: Json }
    }
    Enums: {
      app_role:
        | "admin"
        | "recruiter"
        | "reviewer"
        | "job_seeker"
        | "company_owner"
        | "company_hr"
        | "agency_manager"
        | "agency_officer"
      difficulty_level: "easy" | "medium" | "hard"
      question_type:
        | "multiple_choice"
        | "open_ended"
        | "code"
        | "true_false"
        | "matching"
        | "ordering"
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
      app_role: [
        "admin",
        "recruiter",
        "reviewer",
        "job_seeker",
        "company_owner",
        "company_hr",
        "agency_manager",
        "agency_officer",
      ],
      difficulty_level: ["easy", "medium", "hard"],
      question_type: [
        "multiple_choice",
        "open_ended",
        "code",
        "true_false",
        "matching",
        "ordering",
      ],
    },
  },
} as const
