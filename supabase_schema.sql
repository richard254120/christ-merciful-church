-- ============================================================================
-- CHRIST MERCIFUL CHURCH (CMC) - SUPABASE DATABASE SCHEMA
-- Headquarters: Muhuru Bay - Kastam (Bishop Ken Oguda Rugara)
-- Sub-Branches: Winjo (Pastor Daniel Ochiel) & Kikongo (Pastor David Odoyo)
-- ============================================================================

-- 1. PRAYER REQUESTS TABLE
CREATE TABLE IF NOT EXISTS public.prayer_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    phone TEXT,
    branch TEXT NOT NULL DEFAULT 'Muhuru Bay Kastam (Main Church)',
    prayer_need TEXT NOT NULL,
    is_confidential BOOLEAN DEFAULT true,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'prayed', 'testimony')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. PLAN YOUR VISIT / GUEST BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.visit_bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guest_name TEXT NOT NULL,
    guest_phone TEXT NOT NULL,
    target_branch TEXT NOT NULL,
    has_kids TEXT,
    visit_date DATE,
    attended BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. CONTACT MESSAGES & PASTORAL INQUIRIES
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'in_progress', 'resolved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. NEWSLETTER & WEEKLY SCRIPTURE DEVOTIONS SUBSCRIBERS
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_value TEXT UNIQUE NOT NULL, -- email or phone number
    is_active BOOLEAN DEFAULT true,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. CHURCH ANNOUNCEMENTS TABLE (For Dynamic CMS in the future)
CREATE TABLE IF NOT EXISTS public.church_announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT DEFAULT 'general',
    content TEXT NOT NULL,
    event_date TEXT,
    branch_target TEXT DEFAULT 'All Branches',
    is_pinned BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Allows anonymous visitors on the website to submit forms safely
-- ============================================================================

ALTER TABLE public.prayer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.visit_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.church_announcements ENABLE ROW LEVEL SECURITY;

-- 1. Prayer Requests Insert Policy
DROP POLICY IF EXISTS "Allow public insert into prayer_requests" ON public.prayer_requests;
CREATE POLICY "Allow public insert into prayer_requests" 
ON public.prayer_requests FOR INSERT WITH CHECK (true);

-- 2. Visit Bookings Insert Policy
DROP POLICY IF EXISTS "Allow public insert into visit_bookings" ON public.visit_bookings;
CREATE POLICY "Allow public insert into visit_bookings" 
ON public.visit_bookings FOR INSERT WITH CHECK (true);

-- 3. Contact Messages Insert Policy
DROP POLICY IF EXISTS "Allow public insert into contact_messages" ON public.contact_messages;
CREATE POLICY "Allow public insert into contact_messages" 
ON public.contact_messages FOR INSERT WITH CHECK (true);

-- 4. Newsletter Subscribers Insert Policy
DROP POLICY IF EXISTS "Allow public insert into newsletter_subscribers" ON public.newsletter_subscribers;
CREATE POLICY "Allow public insert into newsletter_subscribers" 
ON public.newsletter_subscribers FOR INSERT WITH CHECK (true);

-- 5. Announcements Read Policy
DROP POLICY IF EXISTS "Allow public select on church_announcements" ON public.church_announcements;
CREATE POLICY "Allow public select on church_announcements" 
ON public.church_announcements FOR SELECT USING (true);

