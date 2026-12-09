-- Structure only. No users, settings, project files, or customer records.

CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private FROM PUBLIC;

GRANT USAGE ON SCHEMA private TO anon, authenticated;

CREATE TABLE public."announcements" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "title" text NOT NULL,
  "body" text DEFAULT ''::text NOT NULL,
  "media_url" text,
  "media_type" text DEFAULT 'image'::text NOT NULL,
  "starts_at" timestamp with time zone,
  "ends_at" timestamp with time zone,
  "is_published" boolean DEFAULT false NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  "title_en" text DEFAULT ''::text NOT NULL,
  "body_en" text DEFAULT ''::text NOT NULL
);

ALTER TABLE public."announcements" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."announcements" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."blog_posts" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "title" text NOT NULL,
  "body" text DEFAULT ''::text NOT NULL,
  "media_url" text,
  "media_type" text DEFAULT 'image'::text NOT NULL,
  "is_published" boolean DEFAULT false NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "title_en" text DEFAULT ''::text NOT NULL,
  "body_en" text DEFAULT ''::text NOT NULL
);

ALTER TABLE public."blog_posts" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."blog_posts" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."customer_chat_messages" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "customer_id" uuid DEFAULT auth.uid() NOT NULL,
  "conversation_id" uuid NOT NULL,
  "role" text NOT NULL,
  "content" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE public."customer_chat_messages" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."customer_chat_messages" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."customer_profiles" (
  "user_id" uuid NOT NULL,
  "full_name" text DEFAULT ''::text NOT NULL,
  "email" text DEFAULT ''::text NOT NULL,
  "phone" text DEFAULT ''::text NOT NULL,
  "contact_phone" text DEFAULT ''::text NOT NULL,
  "company" text DEFAULT ''::text NOT NULL,
  "city" text DEFAULT ''::text NOT NULL,
  "website" text DEFAULT ''::text NOT NULL,
  "auth_providers" text[] DEFAULT '{}'::text[] NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "last_sign_in_at" timestamp with time zone
);

ALTER TABLE public."customer_profiles" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."customer_profiles" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."portfolio_projects" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "title" text NOT NULL,
  "description" text DEFAULT ''::text NOT NULL,
  "category" text DEFAULT 'general'::text NOT NULL,
  "media_url" text,
  "media_type" text DEFAULT 'image'::text NOT NULL,
  "is_published" boolean DEFAULT false NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "is_featured" boolean DEFAULT false NOT NULL,
  "services_provided" text DEFAULT ''::text NOT NULL,
  "title_en" text DEFAULT ''::text NOT NULL,
  "description_en" text DEFAULT ''::text NOT NULL,
  "services_provided_en" text DEFAULT ''::text NOT NULL,
  "challenge" text DEFAULT ''::text NOT NULL,
  "challenge_en" text DEFAULT ''::text NOT NULL,
  "approach" text DEFAULT ''::text NOT NULL,
  "approach_en" text DEFAULT ''::text NOT NULL,
  "outcome" text DEFAULT ''::text NOT NULL,
  "outcome_en" text DEFAULT ''::text NOT NULL,
  "project_url" text
);

ALTER TABLE public."portfolio_projects" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."portfolio_projects" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."service_requests" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "phone" text NOT NULL,
  "email" text,
  "company" text,
  "services" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "details" text NOT NULL,
  "deadline" date,
  "status" text DEFAULT 'new'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "budget" text,
  "attachment_path" text,
  "customer_id" uuid DEFAULT auth.uid(),
  "order_items" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "estimated_total" numeric(16,2),
  "currency" text,
  "estimated_totals" jsonb DEFAULT '[]'::jsonb NOT NULL
);

ALTER TABLE public."service_requests" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."service_requests" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."services" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "title" text NOT NULL,
  "description" text DEFAULT ''::text NOT NULL,
  "sort_order" integer DEFAULT 0 NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "title_en" text DEFAULT ''::text NOT NULL,
  "description_en" text DEFAULT ''::text NOT NULL,
  "personal_visible" boolean DEFAULT false NOT NULL,
  "category" text DEFAULT 'design'::text NOT NULL,
  "price" numeric(12,2),
  "pricing_mode" text DEFAULT 'quote'::text NOT NULL,
  "currency" text DEFAULT 'ILS'::text NOT NULL,
  "delivery_days" integer,
  "image_url" text,
  "billing_period" text DEFAULT 'one_time'::text NOT NULL
);

ALTER TABLE public."services" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."services" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."site_settings" (
  "key" text NOT NULL,
  "value" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_by" uuid
);

ALTER TABLE public."site_settings" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."site_settings" FROM PUBLIC, anon, authenticated, service_role;

CREATE TABLE public."user_roles" (
  "user_id" uuid NOT NULL,
  "role" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE public."user_roles" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public."user_roles" FROM PUBLIC, anon, authenticated, service_role;

ALTER TABLE public.announcements ADD CONSTRAINT "announcements_pkey" PRIMARY KEY (id);

ALTER TABLE public.blog_posts ADD CONSTRAINT "blog_posts_pkey" PRIMARY KEY (id);

ALTER TABLE public.customer_chat_messages ADD CONSTRAINT "customer_chat_messages_pkey" PRIMARY KEY (id);

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_pkey" PRIMARY KEY (user_id);

ALTER TABLE public.portfolio_projects ADD CONSTRAINT "portfolio_projects_pkey" PRIMARY KEY (id);

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_pkey" PRIMARY KEY (id);

ALTER TABLE public.services ADD CONSTRAINT "services_pkey" PRIMARY KEY (id);

ALTER TABLE public.site_settings ADD CONSTRAINT "site_settings_pkey" PRIMARY KEY (key);

ALTER TABLE public.user_roles ADD CONSTRAINT "user_roles_pkey" PRIMARY KEY (user_id);

ALTER TABLE public.announcements ADD CONSTRAINT "announcements_media_type_check" CHECK (media_type = ANY (ARRAY['image'::text, 'video'::text]));

ALTER TABLE public.blog_posts ADD CONSTRAINT "blog_posts_media_type_check" CHECK (media_type = ANY (ARRAY['image'::text, 'video'::text]));

ALTER TABLE public.blog_posts ADD CONSTRAINT "blog_posts_title_check" CHECK (length(TRIM(BOTH FROM title)) >= 1 AND length(TRIM(BOTH FROM title)) <= 180);

ALTER TABLE public.customer_chat_messages ADD CONSTRAINT "customer_chat_messages_content_check" CHECK (length(btrim(content)) >= 1 AND length(btrim(content)) <= 6000);

ALTER TABLE public.customer_chat_messages ADD CONSTRAINT "customer_chat_messages_role_check" CHECK (role = ANY (ARRAY['user'::text, 'assistant'::text]));

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_city_check" CHECK (length(city) <= 100);

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_company_check" CHECK (length(company) <= 120);

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_contact_phone_check" CHECK (length(contact_phone) <= 40);

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_email_check" CHECK (length(email) <= 320);

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_full_name_check" CHECK (length(full_name) <= 100);

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_phone_check" CHECK (length(phone) <= 40);

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_website_check" CHECK (length(website) <= 2048 AND (website = ''::text OR website ~ '^https://[^[:space:]]+$'::text));

ALTER TABLE public.portfolio_projects ADD CONSTRAINT "portfolio_projects_media_type_check" CHECK (media_type = ANY (ARRAY['image'::text, 'video'::text]));

ALTER TABLE public.portfolio_projects ADD CONSTRAINT "portfolio_projects_project_url_check" CHECK (project_url IS NULL OR char_length(project_url) >= 9 AND char_length(project_url) <= 2048 AND project_url ~ '^https://[^[:space:]]+$'::text);

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_attachment_path_check" CHECK (attachment_path IS NULL OR attachment_path ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|jpg|png|webp)$'::text);

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_budget_check" CHECK (budget IS NULL OR length(budget) <= 80);

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_currency_check" CHECK (currency IS NULL OR (currency = ANY (ARRAY['ILS'::text, 'USD'::text, 'SAR'::text])));

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_estimated_total_check" CHECK (estimated_total IS NULL OR estimated_total >= 0::numeric);

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_estimated_totals_check" CHECK (jsonb_typeof(estimated_totals) = 'array'::text AND jsonb_array_length(estimated_totals) <= 6);

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_order_items_check" CHECK (jsonb_typeof(order_items) = 'array'::text AND jsonb_array_length(order_items) <= 50);

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_status_check" CHECK (status = ANY (ARRAY['new'::text, 'reviewing'::text, 'quoted'::text, 'in_progress'::text, 'completed'::text, 'cancelled'::text]));

ALTER TABLE public.services ADD CONSTRAINT "services_billing_period_check" CHECK (billing_period = ANY (ARRAY['one_time'::text, 'monthly'::text]));

ALTER TABLE public.services ADD CONSTRAINT "services_category_check" CHECK (category = ANY (ARRAY['design'::text, 'web'::text, 'video'::text, 'marketing'::text, 'print'::text, 'other'::text]));

ALTER TABLE public.services ADD CONSTRAINT "services_currency_check" CHECK (currency = ANY (ARRAY['ILS'::text, 'USD'::text, 'SAR'::text]));

ALTER TABLE public.services ADD CONSTRAINT "services_delivery_days_check" CHECK (delivery_days IS NULL OR delivery_days >= 1 AND delivery_days <= 365);

ALTER TABLE public.services ADD CONSTRAINT "services_image_url_check" CHECK (image_url IS NULL OR length(image_url) <= 2048 AND image_url ~ '^https://'::text);

ALTER TABLE public.services ADD CONSTRAINT "services_price_check" CHECK (price IS NULL OR price >= 0::numeric AND price <= 9999999.99);

ALTER TABLE public.services ADD CONSTRAINT "services_pricing_mode_check" CHECK (pricing_mode = ANY (ARRAY['quote'::text, 'from'::text, 'fixed'::text]));

ALTER TABLE public.user_roles ADD CONSTRAINT "user_roles_role_check" CHECK (role = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text, 'support'::text, 'client'::text]));

ALTER TABLE public.customer_chat_messages ADD CONSTRAINT "customer_chat_messages_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE public.customer_profiles ADD CONSTRAINT "customer_profiles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

ALTER TABLE public.service_requests ADD CONSTRAINT "service_requests_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES auth.users(id) ON DELETE SET NULL;

ALTER TABLE public.site_settings ADD CONSTRAINT "site_settings_updated_by_fkey" FOREIGN KEY (updated_by) REFERENCES auth.users(id);

ALTER TABLE public.user_roles ADD CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE UNIQUE INDEX service_requests_attachment_path_unique ON public.service_requests USING btree (attachment_path) WHERE (attachment_path IS NOT NULL);

CREATE INDEX service_requests_customer_created_idx ON public.service_requests USING btree (customer_id, created_at DESC);

CREATE INDEX customer_chat_messages_customer_created_idx ON public.customer_chat_messages USING btree (customer_id, created_at DESC, id);

CREATE INDEX customer_chat_messages_conversation_idx ON public.customer_chat_messages USING btree (customer_id, conversation_id, created_at, id);

CREATE INDEX customer_profiles_created_idx ON public.customer_profiles USING btree (created_at DESC);

CREATE INDEX customer_profiles_created_at_idx ON public.customer_profiles USING btree (created_at DESC, user_id);

CREATE OR REPLACE FUNCTION private.current_user_role()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select r.role from public.user_roles r where r.user_id = (select auth.uid()) limit 1
$function$;

REVOKE ALL ON FUNCTION private."current_user_role"() FROM PUBLIC, anon, authenticated, service_role;

GRANT EXECUTE ON FUNCTION private."current_user_role"() TO authenticated;

CREATE OR REPLACE FUNCTION private.prepare_customer_chat_message()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin
  new.customer_id := (select auth.uid());
  new.created_at := now();
  new.content := btrim(new.content);
  return new;
end;
$function$;

REVOKE ALL ON FUNCTION private."prepare_customer_chat_message"() FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.prepare_customer_request()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare
  item jsonb;
  svc public.services%rowtype;
  qty integer;
  snapshots jsonb := '[]'::jsonb;
  names jsonb := '[]'::jsonb;
  groups jsonb := '[]'::jsonb;
begin
  new.customer_id := (select auth.uid());
  new.created_at := now();
  new.status := 'new';
  new.estimated_total := null;
  new.currency := null;
  new.estimated_totals := '[]'::jsonb;
  if jsonb_typeof(new.order_items) is distinct from 'array' then
    raise exception 'Invalid service cart' using errcode = '23514';
  end if;
  if jsonb_array_length(new.order_items) > 50 or length(new.order_items::text) > 40000 then
    raise exception 'Invalid service cart' using errcode = '23514';
  end if;
  -- Legacy contact forms have no catalogue line items; there is no price claim.
  if jsonb_array_length(new.order_items) = 0 then return new; end if;
  if (select count(distinct v->>'service_id') from jsonb_array_elements(new.order_items) v)
      <> jsonb_array_length(new.order_items) then
    raise exception 'Duplicate service' using errcode = '23514';
  end if;
  for item in select value from jsonb_array_elements(new.order_items) loop
    if jsonb_typeof(item) is distinct from 'object'
       or not coalesce(item->>'service_id', '') ~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
       or not coalesce(item->>'quantity', '') ~ '^[0-9]{1,2}$' then
      raise exception 'Invalid service or quantity' using errcode = '23514';
    end if;
    qty := (item->>'quantity')::integer;
    if qty < 1 or qty > 99 then
      raise exception 'Invalid quantity' using errcode = '23514';
    end if;
    select * into svc from public.services
      where id = (item->>'service_id')::uuid and is_active and personal_visible;
    if not found then raise exception 'Service unavailable' using errcode = '23514'; end if;
    if item ? 'unit_price' and ((item->>'unit_price')::numeric is distinct from
       case when svc.pricing_mode = 'quote' then null else svc.price end) then
      raise exception 'Service price changed; review cart' using errcode = '23514';
    end if;
    if item ? 'currency' and (item->>'currency') is distinct from svc.currency then
      raise exception 'Service currency changed; review cart' using errcode = '23514';
    end if;
    if item ? 'pricing_mode' and (item->>'pricing_mode') is distinct from svc.pricing_mode then
      raise exception 'Service pricing changed; review cart' using errcode = '23514';
    end if;
    if item ? 'billing_period' and (item->>'billing_period') is distinct from svc.billing_period then
      raise exception 'Service billing period changed; review cart' using errcode = '23514';
    end if;
    names := names || jsonb_build_array(left(svc.title, 150) || ' × ' || qty);
    snapshots := snapshots || jsonb_build_array(jsonb_build_object(
      'service_id', svc.id, 'title', left(svc.title, 180), 'title_en', left(svc.title_en, 180),
      'quantity', qty, 'unit_price', case when svc.pricing_mode = 'quote' then null else svc.price end,
      'line_total', case when svc.pricing_mode = 'quote' then null else round(svc.price * qty, 2) end,
      'currency', svc.currency, 'pricing_mode', svc.pricing_mode, 'billing_period', svc.billing_period));
  end loop;
  select coalesce(jsonb_agg(jsonb_build_object(
    'currency', g.currency, 'billing_period', g.billing_period, 'total', g.total,
    'is_from', g.is_from, 'quote_count', g.quote_count)
    order by g.billing_period, g.currency), '[]'::jsonb) into groups
  from (
    select v->>'currency' as currency, v->>'billing_period' as billing_period,
      coalesce(sum((v->>'line_total')::numeric), 0) as total,
      bool_or(v->>'pricing_mode' = 'from') as is_from,
      count(*) filter (where v->>'pricing_mode' = 'quote' or v->>'line_total' is null) as quote_count
    from jsonb_array_elements(snapshots) v group by v->>'currency', v->>'billing_period'
  ) g;
  new.services := names;
  new.order_items := snapshots;
  new.estimated_totals := groups;
  if jsonb_array_length(groups) = 1 and (groups->0->>'quote_count')::integer = 0 then
    new.estimated_total := (groups->0->>'total')::numeric;
    new.currency := groups->0->>'currency';
  end if;
  return new;
end;
$function$;

REVOKE ALL ON FUNCTION private."prepare_customer_request"() FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.request_attachment_permitted(p_name text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select exists(select 1 from public.service_requests r where r.attachment_path=p_name and r.created_at>now()-interval '15 minutes' and r.status='new') $function$;

REVOKE ALL ON FUNCTION private."request_attachment_permitted"(p_name text) FROM PUBLIC, anon, authenticated, service_role;

GRANT EXECUTE ON FUNCTION private."request_attachment_permitted"(p_name text) TO anon, authenticated;

CREATE OR REPLACE FUNCTION private.sync_customer_profile()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  providers text[];
  supplied_website text;
begin
  select coalesce(array_agg(value order by value), '{}'::text[]) into providers
  from (
    select distinct left(p.value, 60) as value
    from jsonb_array_elements_text(case
      when jsonb_typeof(new.raw_app_meta_data->'providers') = 'array'
      then new.raw_app_meta_data->'providers' else '[]'::jsonb end) p(value)
    where p.value ~ '^[a-zA-Z0-9_.:-]{1,60}$'
    limit 16
  ) bounded;
  supplied_website := left(coalesce(new.raw_user_meta_data->>'website', ''), 2048);
  if supplied_website !~ '^https://[^[:space:]]+$' then supplied_website := ''; end if;
  insert into public.customer_profiles (
    user_id, full_name, email, phone, contact_phone, company, city, website,
    auth_providers, created_at, last_sign_in_at
  ) values (
    new.id,
    left(btrim(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', '')), 100),
    left(coalesce(new.email, ''), 320), left(coalesce(new.phone, ''), 40),
    left(btrim(coalesce(new.raw_user_meta_data->>'contact_phone', '')), 40),
    left(btrim(coalesce(new.raw_user_meta_data->>'company', '')), 120),
    left(btrim(coalesce(new.raw_user_meta_data->>'city', '')), 100), supplied_website,
    providers, coalesce(new.created_at, now()), new.last_sign_in_at
  ) on conflict (user_id) do update set
    email = excluded.email, phone = excluded.phone,
    auth_providers = excluded.auth_providers,
    last_sign_in_at = excluded.last_sign_in_at, updated_at = now();
  return new;
end;
$function$;

REVOKE ALL ON FUNCTION private."sync_customer_profile"() FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.touch_customer_profile()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin new.updated_at := now(); return new; end;
$function$;

REVOKE ALL ON FUNCTION private."touch_customer_profile"() FROM PUBLIC, anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.reorder_portfolio(p_ids uuid[])
 RETURNS integer
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare n integer;
begin
  if (select auth.uid()) is null or coalesce((select private.current_user_role()), '') not in ('owner','admin','editor') then
    raise exception 'Not authorized' using errcode = '42501';
  end if;
  if p_ids is null or cardinality(p_ids) = 0 or cardinality(p_ids)>1000
     or (select count(distinct x) from unnest(p_ids) as x) <> cardinality(p_ids) then
    raise exception 'Invalid project list' using errcode='22023';
  end if;
  update public.portfolio_projects p set sort_order = q.ord::integer, updated_at = now()
  from unnest(p_ids) with ordinality as q(id,ord) where p.id=q.id;
  get diagnostics n = row_count;
  if n <> cardinality(p_ids) then raise exception 'Project list changed; reload before reordering'; end if;
  return n;
end;$function$;

REVOKE ALL ON FUNCTION public."reorder_portfolio"(p_ids uuid[]) FROM PUBLIC, anon, authenticated, service_role;

GRANT EXECUTE ON FUNCTION public."reorder_portfolio"(p_ids uuid[]) TO authenticated;

CREATE OR REPLACE FUNCTION public.submit_customer_request(p_id uuid, p_name text, p_phone text, p_items jsonb, p_details text, p_email text DEFAULT NULL::text, p_company text DEFAULT NULL::text, p_deadline date DEFAULT NULL::date, p_budget text DEFAULT NULL::text, p_attachment_path text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
declare request_id uuid;
begin
  if (select auth.uid()) is null then
    raise exception 'Sign in to submit a customer request' using errcode = '42501';
  end if;
  if jsonb_typeof(p_items) is distinct from 'array' then
    raise exception 'Invalid service cart' using errcode = '23514';
  end if;
  if jsonb_array_length(p_items) = 0 then
    raise exception 'Select a service first' using errcode = '23514';
  end if;
  insert into public.service_requests (
    id, name, phone, email, company, services, details, deadline, budget, attachment_path, order_items
  ) values (
    p_id, btrim(p_name), btrim(p_phone), nullif(btrim(p_email), ''), nullif(btrim(p_company), ''),
    '[]'::jsonb, btrim(p_details), p_deadline, nullif(btrim(p_budget), ''), p_attachment_path, p_items
  ) returning id into request_id;
  return request_id;
end;
$function$;

REVOKE ALL ON FUNCTION public."submit_customer_request"(p_id uuid, p_name text, p_phone text, p_items jsonb, p_details text, p_email text, p_company text, p_deadline date, p_budget text, p_attachment_path text) FROM PUBLIC, anon, authenticated, service_role;

GRANT EXECUTE ON FUNCTION public."submit_customer_request"(p_id uuid, p_name text, p_phone text, p_items jsonb, p_details text, p_email text, p_company text, p_deadline date, p_budget text, p_attachment_path text) TO authenticated;

CREATE TRIGGER safa_sync_customer_profile AFTER INSERT OR UPDATE ON auth.users FOR EACH ROW EXECUTE FUNCTION private.sync_customer_profile();

CREATE TRIGGER safa_prepare_customer_chat BEFORE INSERT ON public.customer_chat_messages FOR EACH ROW EXECUTE FUNCTION private.prepare_customer_chat_message();

CREATE TRIGGER safa_touch_customer_profile BEFORE UPDATE ON public.customer_profiles FOR EACH ROW EXECUTE FUNCTION private.touch_customer_profile();

CREATE TRIGGER safa_prepare_customer_request BEFORE INSERT ON public.service_requests FOR EACH ROW EXECUTE FUNCTION private.prepare_customer_request();

GRANT SELECT ON TABLE public."announcements" TO anon;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."announcements" TO authenticated;

GRANT SELECT ON TABLE public."blog_posts" TO anon;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."blog_posts" TO authenticated;

GRANT SELECT ON TABLE public."customer_chat_messages" TO authenticated;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."customer_chat_messages" TO service_role;

GRANT SELECT ON TABLE public."customer_profiles" TO authenticated;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."customer_profiles" TO service_role;

GRANT SELECT ON TABLE public."portfolio_projects" TO anon;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."portfolio_projects" TO authenticated;

GRANT SELECT ON TABLE public."service_requests" TO authenticated;

GRANT SELECT ON TABLE public."services" TO anon;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."services" TO authenticated;

GRANT SELECT ON TABLE public."site_settings" TO anon;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."site_settings" TO authenticated;

GRANT DELETE, INSERT, SELECT, UPDATE ON TABLE public."user_roles" TO authenticated;

GRANT INSERT ("company", "deadline", "phone", "services", "attachment_path", "budget", "details", "email", "id", "name", "order_items") ON TABLE public."service_requests" TO anon;

GRANT INSERT ("content", "conversation_id", "role", "id") ON TABLE public."customer_chat_messages" TO authenticated;

GRANT UPDATE ("website", "city", "company", "contact_phone", "full_name") ON TABLE public."customer_profiles" TO authenticated;

GRANT INSERT ("deadline", "email", "attachment_path", "company", "id", "name", "order_items", "phone", "budget", "services", "details") ON TABLE public."service_requests" TO authenticated;

GRANT UPDATE ("status") ON TABLE public."service_requests" TO authenticated;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('site-media', 'site-media', true, 104857600, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm']::text[]);

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('request-attachments', 'request-attachments', false, 5242880, ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp']::text[]);

CREATE POLICY "editors manage announcements" ON public."announcements" AS PERMISSIVE FOR ALL TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text]))) WITH CHECK ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text])));

CREATE POLICY "read current announcements" ON public."announcements" AS PERMISSIVE FOR SELECT TO anon, authenticated USING ((is_published AND ((starts_at IS NULL) OR (starts_at <= now())) AND ((ends_at IS NULL) OR (ends_at >= now()))));

CREATE POLICY "read published blog posts" ON public."blog_posts" AS PERMISSIVE FOR SELECT TO anon, authenticated USING (is_published);

CREATE POLICY "staff manage blog posts" ON public."blog_posts" AS PERMISSIVE FOR ALL TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text]))) WITH CHECK ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text])));

CREATE POLICY "customer or staff reads chat" ON public."customer_chat_messages" AS PERMISSIVE FOR SELECT TO authenticated USING (((customer_id = ( SELECT auth.uid() AS uid)) OR (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'support'::text]))));

CREATE POLICY "customer records own chat" ON public."customer_chat_messages" AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((customer_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "customer reads own profile or authorized staff reads customers" ON public."customer_profiles" AS PERMISSIVE FOR SELECT TO authenticated USING (((user_id = ( SELECT auth.uid() AS uid)) OR (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'support'::text]))));

CREATE POLICY "customer updates own allowed profile fields" ON public."customer_profiles" AS PERMISSIVE FOR UPDATE TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid))) WITH CHECK ((user_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "editors manage projects" ON public."portfolio_projects" AS PERMISSIVE FOR ALL TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text]))) WITH CHECK ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text])));

CREATE POLICY "read published projects" ON public."portfolio_projects" AS PERMISSIVE FOR SELECT TO anon, authenticated USING (is_published);

CREATE POLICY "customers read own requests" ON public."service_requests" AS PERMISSIVE FOR SELECT TO authenticated USING ((customer_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "staff can read requests" ON public."service_requests" AS PERMISSIVE FOR SELECT TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'support'::text])));

CREATE POLICY "staff can update requests" ON public."service_requests" AS PERMISSIVE FOR UPDATE TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'support'::text]))) WITH CHECK ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'support'::text])));

CREATE POLICY "validated request submission" ON public."service_requests" AS PERMISSIVE FOR INSERT TO anon, authenticated WITH CHECK (((status = 'new'::text) AND (NOT (customer_id IS DISTINCT FROM ( SELECT auth.uid() AS uid))) AND ((length(btrim(name)) >= 1) AND (length(btrim(name)) <= 100)) AND ((length(btrim(phone)) >= 3) AND (length(btrim(phone)) <= 40)) AND ((length(btrim(details)) >= 1) AND (length(btrim(details)) <= 2000)) AND (COALESCE(length(company), 0) <= 120) AND (COALESCE(length(email), 0) <= 320) AND
CASE
    WHEN (jsonb_typeof(services) = 'array'::text) THEN (((jsonb_array_length(services) >= 1) AND (jsonb_array_length(services) <= 50)) AND (length((services)::text) <= 12000))
    ELSE false
END));

CREATE POLICY "editors manage services" ON public."services" AS PERMISSIVE FOR ALL TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text]))) WITH CHECK ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text])));

CREATE POLICY "read active services" ON public."services" AS PERMISSIVE FOR SELECT TO anon, authenticated USING (is_active);

CREATE POLICY "admins manage site settings" ON public."site_settings" AS PERMISSIVE FOR ALL TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text]))) WITH CHECK ((( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text])));

CREATE POLICY "public can read site settings" ON public."site_settings" AS PERMISSIVE FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "owners manage roles" ON public."user_roles" AS PERMISSIVE FOR ALL TO authenticated USING ((( SELECT private.current_user_role() AS current_user_role) = 'owner'::text)) WITH CHECK ((( SELECT private.current_user_role() AS current_user_role) = 'owner'::text));

CREATE POLICY "users can read own role" ON public."user_roles" AS PERMISSIVE FOR SELECT TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "admins delete site media" ON storage."objects" AS PERMISSIVE FOR DELETE TO authenticated USING (((bucket_id = 'site-media'::text) AND (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text]))));

CREATE POLICY "editors update site media" ON storage."objects" AS PERMISSIVE FOR UPDATE TO authenticated USING (((bucket_id = 'site-media'::text) AND (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text])))) WITH CHECK (((bucket_id = 'site-media'::text) AND (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text]))));

CREATE POLICY "editors upload site media" ON storage."objects" AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'site-media'::text) AND (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text]))));

CREATE POLICY "request attachment one-time upload" ON storage."objects" AS PERMISSIVE FOR INSERT TO anon, authenticated WITH CHECK (((bucket_id = 'request-attachments'::text) AND private.request_attachment_permitted(name)));

CREATE POLICY "request staff download attachments" ON storage."objects" AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = 'request-attachments'::text) AND (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'support'::text]))));

CREATE POLICY "studio staff can list site media" ON storage."objects" AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = 'site-media'::text) AND (( SELECT private.current_user_role() AS current_user_role) = ANY (ARRAY['owner'::text, 'admin'::text, 'editor'::text]))));
