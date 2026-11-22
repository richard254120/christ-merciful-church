/**
 * Christ Merciful Church (CMC) - Supabase Integration Client
 * Handles real-time cloud data storage for:
 * 1. Prayer Requests
 * 2. Plan Your Visit VIP Bookings
 * 3. Pastoral Contact Inquiries
 * 4. Weekly Devotion Newsletter Subscriptions
 */

// Supabase Project Credentials for Christ Merciful Church (CMC)
// Project Base URL (from Supabase Dashboard)
const SUPABASE_URL = "https://slpfxtvjqchukbsqstgi.supabase.co";

// Supabase Public / Publishable Key (safe to use in frontend client; respects Row Level Security)
const SUPABASE_ANON_KEY = "sb_publishable_ck6fY3OLBjZmfaUisI5HvA_XD5flL3d";

// NOTE ON SECURITY:
// The Secret Key ("sb_secret_...") must NEVER be placed in this frontend client file!
// It has full administrative privileges that bypass Row Level Security.
// It is securely stored in your local .env file (which is git-ignored).

let supabaseClient = null;

function getSupabase() {
  if (supabaseClient) return supabaseClient;
  if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      // Auto-clean base URL in case /rest/v1/ or trailing slash is attached
      const baseUrl = SUPABASE_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
      supabaseClient = window.supabase.createClient(baseUrl, SUPABASE_ANON_KEY);
      return supabaseClient;
    } catch (err) {
      console.warn("Supabase initialization warning:", err);
    }
  }
  return null;
}

// 1. Save Prayer Request to Supabase
async function dbSavePrayerRequest(prayerData) {
  const sb = getSupabase();
  if (!sb) {
    const msg = "Supabase client not initialized. Check SUPABASE_URL and SUPABASE_ANON_KEY in assets/js/supabase-config.js";
    console.error("❌ " + msg);
    return { success: false, error: msg };
  }

  try {
    const { data, error } = await sb
      .from('prayer_requests')
      .insert([{
        full_name: prayerData.fullName,
        phone: prayerData.phone,
        branch: prayerData.branch,
        prayer_need: prayerData.prayerNeed,
        is_confidential: prayerData.isConfidential ?? true
      }])
      .select();

    if (error) {
      console.error("❌ Supabase insert error (prayer_requests):", error);
      return { success: false, error: error.message || JSON.stringify(error) };
    }
    console.log("✅ Prayer request successfully saved to Supabase:", data);
    return { success: true, data };
  } catch (err) {
    console.error("❌ Supabase Prayer Request Exception:", err);
    return { success: false, error: err.message };
  }
}

// 2. Save Plan Your Visit Booking
async function dbSaveVisitBooking(bookingData) {
  const sb = getSupabase();
  if (!sb) {
    const msg = "Supabase client not initialized.";
    console.error("❌ " + msg);
    return { success: false, error: msg };
  }

  try {
    const { data, error } = await sb
      .from('visit_bookings')
      .insert([{
        guest_name: bookingData.guestName,
        guest_phone: bookingData.guestPhone,
        target_branch: bookingData.targetBranch,
        has_kids: bookingData.hasKids
      }])
      .select();

    if (error) {
      console.error("❌ Supabase insert error (visit_bookings):", error);
      return { success: false, error: error.message || JSON.stringify(error) };
    }
    console.log("✅ Visit booking successfully saved to Supabase:", data);
    return { success: true, data };
  } catch (err) {
    console.error("❌ Supabase Visit Booking Exception:", err);
    return { success: false, error: err.message };
  }
}

// 3. Save Contact Inquiry
async function dbSaveContactMessage(msgData) {
  const sb = getSupabase();
  if (!sb) {
    const msg = "Supabase client not initialized.";
    console.error("❌ " + msg);
    return { success: false, error: msg };
  }

  try {
    const { data, error } = await sb
      .from('contact_messages')
      .insert([{
        name: msgData.name,
        phone: msgData.phone,
        email: msgData.email,
        subject: msgData.subject,
        message: msgData.message
      }])
      .select();

    if (error) {
      console.error("❌ Supabase insert error (contact_messages):", error);
      return { success: false, error: error.message || JSON.stringify(error) };
    }
    console.log("✅ Contact message successfully saved to Supabase:", data);
    return { success: true, data };
  } catch (err) {
    console.error("❌ Supabase Contact Message Exception:", err);
    return { success: false, error: err.message };
  }
}

// 4. Save Newsletter Subscription
async function dbSaveNewsletter(contactValue) {
  const sb = getSupabase();
  if (!sb) {
    const msg = "Supabase client not initialized.";
    console.error("❌ " + msg);
    return { success: false, error: msg };
  }

  try {
    const { data, error } = await sb
      .from('newsletter_subscribers')
      .insert([{ contact_value: contactValue }])
      .select();

    if (error) {
      console.error("❌ Supabase insert error (newsletter):", error);
      return { success: false, error: error.message || JSON.stringify(error) };
    }
    console.log("✅ Newsletter subscription successfully saved to Supabase:", data);
    return { success: true, data };
  } catch (err) {
    console.error("❌ Supabase Newsletter Exception:", err);
    return { success: false, error: err.message };
  }
}

