/**
 * Waste Collection Schedule App - Core JavaScript
 * Native WebView Compatible (Secure appassets context)
 */

(function() {
  'use strict';

  // --- Global Error Catcher ---
  window.onerror = function(message, source, lineno, colno, error) {
    console.error("Global Error Caught:", message, source, lineno, colno, error);
    var box = document.getElementById('global-error-box');
    var msgSpan = document.getElementById('global-error-msg');
    if (box && msgSpan) {
      msgSpan.textContent = "Error: " + message;
      box.classList.add('show');
    }
    return false;
  };

  window.onunhandledrejection = function(event) {
    console.error("Unhandled Promise Rejection:", event.reason);
    var box = document.getElementById('global-error-box');
    var msgSpan = document.getElementById('global-error-msg');
    if (box && msgSpan) {
      msgSpan.textContent = "Error: " + (event.reason ? event.reason.message || event.reason : "Async failure");
      box.classList.add('show');
    }
  };

  window.dismissGlobalError = function() {
    var box = document.getElementById('global-error-box');
    if (box) box.classList.remove('show');
  };

  // --- Constants & Waste Types ---
  var WASTE_TYPES = {
    WET: { id: 'WET', name: 'Wet Waste', color: '#2E7D32', bg: '#E8F5E9', icon: '🍃', badgeClass: 'wet', desc: 'Food scraps, vegetable peels' },
    DRY: { id: 'DRY', name: 'Dry Waste', color: '#1976D2', bg: '#E3F2FD', icon: '📦', badgeClass: 'dry', desc: 'Paper, plastic, glass, metal' },
    RECYCLABLE: { id: 'RECYCLABLE', name: 'Recyclables', color: '#F57F17', bg: '#FFFDE7', icon: '♻️', badgeClass: 'recyclable', desc: 'Clean paper, PET bottles, cans' },
    HAZARDOUS: { id: 'HAZARDOUS', name: 'Hazardous Waste', color: '#D32F2F', bg: '#FFEBEE', icon: '⚠️', badgeClass: 'hazardous', desc: 'Batteries, chemicals, medical waste' },
    EWASTE: { id: 'EWASTE', name: 'E-Waste', color: '#616161', bg: '#F5F5F5', icon: '💻', badgeClass: 'ewaste', desc: 'Old phones, chargers, electronics' }
  };

  // --- Bilingual Dictionary (English & Tamil) ---
  var TRANSLATIONS = {
    en: {
      app_title: "Waste Collection Schedule",
      app_subtitle: "Smart Schedule, Real-Time Truck Tracking & Zero-Waste Community",
      brand_subtitle: "Smart Schedule, Real-Time Truck Tracking & Zero-Waste Community",
      skip: "Skip",
      next: "Next",
      ob1_title: "Timely Waste Schedules",
      ob1_desc: "Know exactly when wet, dry, recyclable, and hazardous waste are collected in your ward.",
      ob2_title: "Live Truck Tracking",
      ob2_desc: "Get timely arrival alerts and follow the collection vehicle with live status updates.",
      ob3_title: "Zero-Waste Community",
      ob3_desc: "Learn segregation guidelines, report missed pickups with GPS photos, and earn eco rewards.",
      login_title: "Citizen Login",
      login_subtitle: "Enter your registered details to access your collection schedule.",
      label_email_or_phone: "Email or 10-Digit Phone",
      label_password: "Password",
      remember_me: "Remember Me",
      forgot_password: "Forgot Password?",
      btn_login: "Login",
      no_account: "Don't have an account?",
      btn_signup_link: "Sign Up",
      signup_header: "Join Clean City",
      signup_sub: "Register to receive live pickup alerts and track collection trucks.",
      create_account: "Create Account",
      signup_subtitle: "Enter your residential details for accurate schedules.",
      label_fullname: "Full Name",
      label_email: "Email Address",
      label_phone: "Mobile Number (10 Digits)",
      label_area: "Area / Ward",
      use_gps_location: "Use Current Location",
      label_confirm_password: "Confirm Password",
      btn_register: "Create Account",
      has_account: "Already have an account?",
      btn_login_link: "Login",
      tab_home: "Home",
      tab_schedule: "Schedule",
      tab_map: "Map",
      tab_profile: "Profile",
      live_tracking: "LIVE TRACKING",
      next_collection_arrival: "Estimated Arrival",
      status_started: "Depot",
      status_onway: "On Way",
      status_arrived: "Arrived",
      status_completed: "Done",
      today_collections: "Today's Collections",
      view_all: "View All",
      quick_actions: "Quick Actions",
      action_report: "Report Issue",
      action_guide: "Guidelines",
      eco_score: "ECO CITIZEN STREAK",
      weekly_summary: "Weekly Segregation Summary",
      calendar_title: "Monthly Calendar",
      reminders_title: "Collection Reminders",
      reminders_info: "Get timely native Android notifications before the garbage truck arrives at your street.",
      waste_type_alerts: "Per-Waste-Type Alerts",
      timing_settings: "Timing & Notification Time",
      notify_me: "Notify Me:",
      repeat_preference: "Repeat Preference:",
      test_notification: "Send Test Notification",
      notifications_title: "Notifications",
      mark_all_read: "Mark all as read",
      today: "TODAY",
      earlier: "EARLIER",
      guidelines_title: "Segregation Guidelines",
      where_item_goes: "Where does an item go?",
      report_issue_title: "Report Waste Issue",
      submit_grievance: "Submit Citizen Grievance",
      grievance_sub: "Sanitation supervisors in your ward are automatically notified of reported issues.",
      issue_category: "Issue Category",
      select_issue: "Select issue type",
      detailed_description: "Detailed Description",
      photo_evidence: "Photo Evidence (Camera / Gallery)",
      tap_photo: "Tap to snap or upload photo",
      photo_optional: "JPG, PNG (Optional but helps rapid resolution)",
      gps_location: "GPS Location",
      refresh_gps: "Detect Current GPS",
      submit_report: "Submit Report",
      your_complaints: "Your Complaint History",
      loading_map: "Loading Live Map...",
      requesting_gps: "Requesting GPS access and nearby recycling points...",
      retry_map: "Retry Map",
      report_bin: "Report Bin",
      view_schedule: "View Schedule",
      preferences: "Preferences & Settings",
      language_label: "App Language",
      language_sub: "English / தமிழ்",
      dark_mode: "Dark Mode",
      dark_mode_sub: "High contrast night theme",
      account_management: "Account Management",
      edit_profile: "Edit Profile Details",
      change_password: "Change Password",
      btn_logout: "Logout",
      more_settings_title: "More & Helplines",
      sanitation_helplines: "Emergency & Sanitation Helplines",
      information_legal: "Information & Legal",
      privacy_policy: "Privacy Policy",
      terms_service: "Terms of Service",
      about_app: "About Waste Collection Schedule App",
      logout_confirm_title: "Logout of Account?",
      logout_confirm_desc: "Are you sure you want to logout? You will need to enter your password to sign in again.",
      yes_logout: "Yes, Logout",
      cancel: "Cancel",
      close: "Close",
      forgot_pwd_title: "Reset Password",
      forgot_pwd_desc: "Enter your registered email or phone to reset your password offline.",
      new_password: "New Password",
      verify_account: "Verify Account",
      save_changes: "Save Changes",
      current_password: "Current Password",
      update_password: "Update Password",
      chip_all: "All",
      admin_portal_link: "🔒 Sanitation Officer / Admin Login",
      delete_my_account: "Delete my account",
      delete_account_title: "Delete Account & Data?",
      delete_account_desc: "This will permanently delete your profile, reminders, complaints, notifications, and eco points stored on this device. This action cannot be undone.",
      confirm_delete_account: "Yes, Delete My Account",
      more_settings_section: "Settings",
      pref_notifications: "Notifications",
      pref_notifications_sub: "Pickup & truck arrival alerts",
      pref_reminder_sound: "Reminder Sound",
      pref_reminder_sound_sub: "Play sound/chime for reminders",
      more_help_support: "Help & Support",
      more_feedback_title: "Feedback",
      feedback_rate_prompt: "Rate your experience",
      feedback_placeholder: "Share suggestions or issues...",
      feedback_submit: "Submit Feedback",
      feedback_thanks: "Thank you for your feedback! It has been saved.",
      more_share_app: "Share App",
      share_app_headline: "Invite neighbours & friends",
      share_app_desc: "Help your ward keep streets clean and stay on schedule.",
      share_app_btn: "Share App",
      did_you_know_title: "Did you know?",
      next_tip: "Next tip ↻",
      footer_app_version: "Waste Collection Schedule App • v1.0.0",
      footer_tagline: "Made for a cleaner city",
      sample_number_tag: "Sample number",
      no_helpline_area: "No helpline added for this area yet",
      national_emergency_title: "National Emergency Helplines",
      hl_call_btn: "📞 Call",
      hl_action_call: "Call",
      hl_action_add_contact: "Add to contact",
      hl_action_copy: "Copy",
      hl_action_share: "Share",
      admin_setup_title: "Set up admin account",
      admin_setup_sub: "Create your sanitation officer credentials for this device",
      admin_setup_name_label: "Admin Name",
      admin_email_label: "Admin Email",
      admin_sec_question_label: "Security Question (for password reset)",
      admin_sec_answer_label: "Security Answer",
      admin_setup_btn: "Complete Setup",
      admin_only_note: "Authorised sanitation officers only",
      admin_login_title: "Admin Login",
      admin_portal_title: "Admin Portal",
      admin_summary_heading: "Dashboard Summary",
      admin_kpi_users: "Registered Users",
      admin_kpi_complaints: "Total Complaints",
      admin_kpi_pending: "Pending Complaints",
      admin_kpi_today: "Today's Collections",
      admin_tools_heading: "Management Tools",
      admin_card_schedules: "Schedule Manager",
      admin_card_schedules_sub: "Add, edit & delete ward runs",
      admin_card_points: "Collection Points",
      admin_card_points_sub: "Map bins & recycling hubs",
      admin_card_helplines: "Helpline Editor",
      admin_card_helplines_sub: "Area numbers & contacts",
      admin_card_complaints: "Complaints",
      admin_card_complaints_sub: "Review & update statuses",
      admin_card_announcements: "Announcements",
      admin_card_announcements_sub: "Publish citizen alerts",
      admin_card_security_sub: "Update officer password",
      admin_back_dashboard: "← Dashboard",
      admin_sched_waste_type: "Waste Type",
      admin_sched_days: "Collection Days",
      admin_sched_start: "Start Time",
      admin_sched_end: "End Time",
      admin_sched_vehicle: "Vehicle Number",
      admin_sched_save: "Save Schedule",
      admin_sched_update: "Update Schedule",
      admin_sched_list_title: "Schedules for Selected Area",
      admin_pt_name: "Point Name",
      admin_pt_type: "Point Type",
      admin_pt_coords: "Coordinates",
      admin_use_current_loc: "📍 Use my current location",
      admin_pt_lat: "Latitude",
      admin_pt_lon: "Longitude",
      admin_pt_save: "Save Point",
      admin_pt_update: "Update Point",
      admin_pt_list_title: "Points for Selected Area",
      admin_hl_area: "Area / Ward Key",
      admin_hl_title_label: "Helpline Title / Designation",
      admin_hl_phone_label: "Phone Number",
      admin_hl_mark_sample: "Label as Sample number",
      admin_hl_save: "Add Helpline",
      admin_hl_update: "Update Helpline",
      admin_hl_existing: "Saved Helplines for Selected Area",
      status_submitted: "Submitted",
      status_in_progress: "In Progress",
      status_resolved: "Resolved",
      admin_ann_title: "Alert Title",
      admin_ann_msg: "Message",
      admin_ann_date: "Date",
      admin_ann_area: "Target Area",
      admin_ann_publish: "Publish Announcement",
      admin_ann_list_title: "Published Announcements",
      admin_logout_title: "Logout of Admin Portal?",
      admin_logout_desc: "Your officer session will end and you will return to Citizen Login.",
      admin_change_pwd_title: "Change Admin Password",
      admin_forgot_title: "Reset Admin Password",
      admin_forgot_desc: "Verify your registered admin email and answer your security question."
    },
    ta: {
      app_title: "குப்பை சேகரிப்பு அட்டவணை",
      app_subtitle: "ஸ்மார்ட் அட்டவணை, நேரடி வாகன கண்காணிப்பு & தூய நகரம்",
      brand_subtitle: "ஸ்மார்ட் அட்டவணை, நேரடி வாகன கண்காணிப்பு & தூய நகரம்",
      skip: "தவிர்",
      next: "அடுத்து",
      ob1_title: "சரியான நேர அட்டவணை",
      ob1_desc: "உங்கள் பகுதியில் ஈர, உலர், மறுசுழற்சி மற்றும் அபாயகர கழிவுகள் எப்போது சேகரிக்கப்படும் என்பதை அறிந்து கொள்ளுங்கள்.",
      ob2_title: "நேரடி வாகன கண்காணிப்பு",
      ob2_desc: "குப்பை லாரி உங்கள் தெருவிற்கு வரும் நேரத்தை உடனுக்குடன் அறிந்து கொள்ளுங்கள்.",
      ob3_title: "தூய்மையான சமூகம்",
      ob3_desc: "கழிவு பிரிக்கும் வழிகாட்டுதல்கள் மற்றும் புகார்களைப் பதிவு செய்து சுற்றுச்சூழல் புள்ளிகளைப் பெறுங்கள்.",
      login_title: "குடிமக்கள் உள்நுழைவு",
      login_subtitle: "உங்கள் அட்டவணையை அணுக பதிவு செய்த விவரங்களை உள்ளிடவும்.",
      label_email_or_phone: "மின்னஞ்சல் அல்லது 10 இலக்க மொபைல்",
      label_password: "கடவுச்சொல்",
      remember_me: "என்னை நினைவில் கொள்",
      forgot_password: "கடவுச்சொல் மறந்துவிட்டதா?",
      btn_login: "உள்நுழை",
      no_account: "கணக்கு இல்லையா?",
      btn_signup_link: "பதிவு செய்க",
      signup_header: "தூய நகரில் இணையுங்கள்",
      signup_sub: "நேரடி எச்சரிக்கைகள் மற்றும் குப்பை லாரிகளைக் கண்காணிக்க பதிவு செய்யுங்கள்.",
      create_account: "கணக்கு தொடங்கவும்",
      signup_subtitle: "துல்லியமான அட்டவணைக்கு உங்கள் பகுதி விவரங்களை உள்ளிடவும்.",
      label_fullname: "முழு பெயர்",
      label_email: "மின்னஞ்சல் முகவரி",
      label_phone: "மொபைல் எண் (10 இலக்கங்கள்)",
      label_area: "பகுதி / வார்டு",
      use_gps_location: "தற்போதைய இருப்பிடத்தைப் பயன்படுத்து",
      label_confirm_password: "கடவுச்சொல்லை உறுதிப்படுத்து",
      btn_register: "கணக்கை உருவாக்கு",
      has_account: "ஏற்கனவே கணக்கு உள்ளதா?",
      btn_login_link: "உள்நுழையவும்",
      tab_home: "முகப்பு",
      tab_schedule: "அட்டவணை",
      tab_map: "வரைபடம்",
      tab_profile: "சுயவிவரம்",
      live_tracking: "நேரடி கண்காணிப்பு",
      next_collection_arrival: "எதிர்பார்க்கப்படும் வருகை",
      status_started: "நிலையத்தில்",
      status_onway: "வழியில்",
      status_arrived: "வந்தது",
      status_completed: "முடிந்தது",
      today_collections: "இன்றைய சேகரிப்புகள்",
      view_all: "அனைத்தையும் பார்",
      quick_actions: "விரைவு செயல்கள்",
      action_report: "புகார் செய்க",
      action_guide: "வழிகாட்டுதல்கள்",
      eco_score: "சுற்றுச்சூழல் புள்ளி",
      weekly_summary: "வாராந்திர சுருக்கம்",
      calendar_title: "மாதாந்திர காலண்டர்",
      reminders_title: "சேகரிப்பு நினைவூட்டல்கள்",
      reminders_info: "குப்பை லாரி உங்கள் தெருவுக்கு வருவதற்கு முன் அறிவிப்புகளைப் பெறுங்கள்.",
      waste_type_alerts: "கழிவு வகை அறிவிப்புகள்",
      timing_settings: "நேர அமைப்புகள்",
      notify_me: "அறிவிப்பு நேரம்:",
      repeat_preference: "மீண்டும் மீண்டும்:",
      test_notification: "சோதனை அறிவிப்பு அனுப்பு",
      notifications_title: "அறிவிப்புகள்",
      mark_all_read: "அனைத்தையும் படித்ததாகக் குறி",
      today: "இன்று",
      earlier: "முந்தையவை",
      guidelines_title: "கழிவு பிரிக்கும் முறைகள்",
      where_item_goes: "எந்த குப்பை எங்கு போட வேண்டும்?",
      report_issue_title: "குப்பை சிக்கலைத் தெரிவி",
      submit_grievance: "பொதுமக்கள் புகார் சமர்ப்பிக்க",
      grievance_sub: "உங்கள் வார்டு சுகாதார ஆய்வாளருக்கு உடனே தகவல் தெரிவிக்கப்படும்.",
      issue_category: "சிக்கல் வகை",
      select_issue: "சிக்கல் வகையைத் தேர்ந்தெடுக்கவும்",
      detailed_description: "விளக்கம்",
      photo_evidence: "புகைப்படம் (கேமரா / கேலரி)",
      tap_photo: "புகைப்படம் எடுக்க அல்லது பதிவேற்ற தட்டவும்",
      photo_optional: "JPG, PNG (விரைவு தீர்வுக்கு உதவும்)",
      gps_location: "ஜி.பி.எஸ் இருப்பிடம்",
      refresh_gps: "ஜி.பி.எஸ் புதுப்பி",
      submit_report: "புகாரை சமர்ப்பி",
      your_complaints: "உங்கள் புகார்கள் வரலாறு",
      loading_map: "வரைபடம் ஏற்றப்படுகிறது...",
      requesting_gps: "ஜி.பி.எஸ் அனுமதி பெறப்படுகிறது...",
      retry_map: "மீண்டும் முயற்சி",
      report_bin: "தொட்டியைப் புகாரளி",
      view_schedule: "அட்டவணை பார்",
      preferences: "விருப்பங்கள் & அமைப்புகள்",
      language_label: "பயன்பாட்டு மொழி",
      language_sub: "English / தமிழ்",
      dark_mode: "டார்க் மோட்",
      dark_mode_sub: "இருண்ட திரை அமைப்பு",
      account_management: "கணக்கு மேலாண்மை",
      edit_profile: "சுயவிவரத்தை திருத்து",
      change_password: "கடவுச்சொல்லை மாற்று",
      btn_logout: "வெளியேறு",
      more_settings_title: "கூடுதல் & உதவி எண்கள்",
      sanitation_helplines: "பகுதி உதவி எண்கள்",
      information_legal: "விதிமுறைகள் & தகவல்",
      privacy_policy: "தனியுரிமைக் கொள்கை",
      terms_service: "சேவை விதிமுறைகள்",
      about_app: "குப்பை சேகரிப்பு அட்டவணை செயலி பற்றி",
      logout_confirm_title: "கணக்கிலிருந்து வெளியேறவா?",
      logout_confirm_desc: "நீங்கள் உறுதியாக வெளியேற விரும்புகிறீர்களா? மீண்டும் உள்நுழைய கடவுச்சொல் தேவை.",
      yes_logout: "ஆம், வெளியேறு",
      cancel: "ரத்து செய்",
      close: "மூடு",
      forgot_pwd_title: "கடவுச்சொல் மீட்டமை",
      forgot_pwd_desc: "பதிவு செய்த மின்னஞ்சல் அல்லது தொலைபேசியை உள்ளிடவும்.",
      new_password: "புதிய கடவுச்சொல்",
      verify_account: "சரிபார்க்கவும்",
      save_changes: "மாற்றங்களைச் சேமி",
      current_password: "தற்போதைய கடவுச்சொல்",
      update_password: "கடவுச்சொல்லைப் புதுப்பி",
      chip_all: "அனைத்தும்",
      admin_portal_link: "🔒 சுகாதார அதிகாரி / நிர்வாக உள்நுழைவு",
      delete_my_account: "என் கணக்கை நீக்கு",
      delete_account_title: "கணக்கு மற்றும் தரவை நீக்கவா?",
      delete_account_desc: "இந்த சாதனத்தில் சேமிக்கப்பட்ட உங்கள் சுயவிவரம், நினைவூட்டல்கள், புகார்கள், அறிவிப்புகள் மற்றும் சுற்றுச்சூழல் புள்ளிகள் நிரந்தரமாக நீக்கப்படும். இதை மாற்ற முடியாது.",
      confirm_delete_account: "ஆம், என் கணக்கை நீக்கு",
      more_settings_section: "அமைப்புகள்",
      pref_notifications: "அறிவிப்புகள்",
      pref_notifications_sub: "வாகன வருகை & சேகரிப்பு எச்சரிக்கைகள்",
      pref_reminder_sound: "நினைவூட்டல் ஒலி",
      pref_reminder_sound_sub: "நினைவூட்டல்களுக்கு ஒலி இயக்கவும்",
      more_help_support: "உதவி & ஆதரவு",
      more_feedback_title: "கருத்துகள்",
      feedback_rate_prompt: "உங்கள் அனுபவத்தை மதிப்பிடுங்கள்",
      feedback_placeholder: "ஆலோசனைகள் அல்லது கருத்துகளைப் பகிரவும்...",
      feedback_submit: "கருத்தைச் சமர்ப்பி",
      feedback_thanks: "உங்கள் கருத்துக்கு நன்றி! இது சேமிக்கப்பட்டது.",
      more_share_app: "செயலியைப் பகிர்",
      share_app_headline: "அண்டை வீட்டார் & நண்பர்களை அழைக்கவும்",
      share_app_desc: "உங்கள் பகுதியைத் தூய்மையாக வைத்திருக்க உதவுங்கள்.",
      share_app_btn: "பகிர்",
      did_you_know_title: "உங்களுக்குத் தெரியுமா?",
      next_tip: "அடுத்த தகவல் ↻",
      footer_app_version: "குப்பை சேகரிப்பு அட்டவணை செயலி • v1.0.0",
      footer_tagline: "தூய்மையான நகரத்திற்காக உருவாக்கப்பட்டது",
      sample_number_tag: "மாதிரி எண்",
      no_helpline_area: "இந்த பகுதிக்கு உதவி எண் இன்னும் சேர்க்கப்படவில்லை",
      national_emergency_title: "தேசிய அவசர உதவி எண்கள்",
      hl_call_btn: "📞 அழை",
      hl_action_call: "அழைக்கவும்",
      hl_action_add_contact: "தொடர்பில் சேர்",
      hl_action_copy: "நகலெடு",
      hl_action_share: "பகிர்",
      admin_setup_title: "நிர்வாக கணக்கை அமைக்கவும்",
      admin_setup_sub: "இந்த சாதனத்திற்கான சுகாதார அதிகாரி விவரங்களை உருவாக்கவும்",
      admin_setup_name_label: "நிர்வாகி பெயர்",
      admin_email_label: "நிர்வாக மின்னஞ்சல்",
      admin_sec_question_label: "பாதுகாப்பு கேள்வி (கடவுச்சொல் மீட்டமைக்க)",
      admin_sec_answer_label: "பாதுகாப்பு பதில்",
      admin_setup_btn: "அமைப்பை நிறைவு செய்",
      admin_only_note: "அங்கீகரிக்கப்பட்ட சுகாதார அதிகாரிகள் மட்டுமே",
      admin_login_title: "நிர்வாக உள்நுழைவு",
      admin_portal_title: "நிர்வாக பகுதி",
      admin_summary_heading: "டாஷ்போர்டு சுருக்கம்",
      admin_kpi_users: "பதிவு செய்த பயனர்கள்",
      admin_kpi_complaints: "மொத்த புகார்கள்",
      admin_kpi_pending: "நிலுவையில் உள்ள புகார்கள்",
      admin_kpi_today: "இன்றைய சேகரிப்புகள்",
      admin_tools_heading: "மேலாண்மை கருவிகள்",
      admin_card_schedules: "அட்டவணை மேலாளர்",
      admin_card_schedules_sub: "வார்டு நேரங்களைச் சேர், திருத்து, நீக்கு",
      admin_card_points: "சேகரிப்பு இடங்கள்",
      admin_card_points_sub: "தொட்டிகள் & மறுசுழற்சி மையங்கள்",
      admin_card_helplines: "உதவி எண் திருத்தி",
      admin_card_helplines_sub: "பகுதி எண்கள் & தொடர்புகள்",
      admin_card_complaints: "புகார்கள்",
      admin_card_complaints_sub: "புகார்களைப் பார்த்து நிலையை மாற்று",
      admin_card_announcements: "அறிவிப்புகள்",
      admin_card_announcements_sub: "குடிமக்களுக்கு அறிவிப்பு வெளியிடு",
      admin_card_security_sub: "அதிகாரி கடவுச்சொல்லை மாற்று",
      admin_back_dashboard: "← டாஷ்போர்டு",
      admin_sched_waste_type: "கழிவு வகை",
      admin_sched_days: "சேகரிப்பு நாட்கள்",
      admin_sched_start: "தொடக்க நேரம்",
      admin_sched_end: "முடிவு நேரம்",
      admin_sched_vehicle: "வாகன எண்",
      admin_sched_save: "அட்டவணையைச் சேமி",
      admin_sched_update: "அட்டவணையைப் புதுப்பி",
      admin_sched_list_title: "தேர்ந்தெடுக்கப்பட்ட பகுதியின் அட்டவணைகள்",
      admin_pt_name: "இடத்தின் பெயர்",
      admin_pt_type: "இடத்தின் வகை",
      admin_pt_coords: "ஆயத்தொலைவுகள்",
      admin_use_current_loc: "📍 தற்போதைய இருப்பிடத்தைப் பயன்படுத்து",
      admin_pt_lat: "அட்சரேகை (Lat)",
      admin_pt_lon: "தீர்க்கரேகை (Lon)",
      admin_pt_save: "இடத்தைச் சேமி",
      admin_pt_update: "இடத்தைப் புதுப்பி",
      admin_pt_list_title: "தேர்ந்தெடுக்கப்பட்ட பகுதியின் இடங்கள்",
      admin_hl_area: "பகுதி / வார்டு",
      admin_hl_title_label: "உதவி மையம் / பதவி",
      admin_hl_phone_label: "தொலைபேசி எண்",
      admin_hl_mark_sample: "மாதிரி எண்ணாகக் குறி",
      admin_hl_save: "உதவி எண்ணைச் சேர்",
      admin_hl_update: "உதவி எண்ணைப் புதுப்பி",
      admin_hl_existing: "தேர்ந்தெடுக்கப்பட்ட பகுதியின் உதவி எண்கள்",
      status_submitted: "சமர்ப்பிக்கப்பட்டது",
      status_in_progress: "நடவடிக்கையில்",
      status_resolved: "தீர்க்கப்பட்டது",
      admin_ann_title: "அறிவிப்பு தலைப்பு",
      admin_ann_msg: "செய்தி",
      admin_ann_date: "தேதி",
      admin_ann_area: "இலக்கு பகுதி",
      admin_ann_publish: "அறிவிப்பை வெளியிடு",
      admin_ann_list_title: "வெளியிடப்பட்ட அறிவிப்புகள்",
      admin_logout_title: "நிர்வாக பகுதியிலிருந்து வெளியேறவா?",
      admin_logout_desc: "உங்கள் அதிகாரி அமர்வு முடிந்து குடிமக்கள் உள்நுழைவுக்குத் திரும்புவீர்கள்.",
      admin_change_pwd_title: "நிர்வாக கடவுச்சொல்லை மாற்று",
      admin_forgot_title: "நிர்வாக கடவுச்சொல்லை மீட்டமை",
      admin_forgot_desc: "உங்கள் பதிவு செய்த நிர்வாக மின்னஞ்சலைச் சரிபார்த்து பாதுகாப்பு கேள்விக்கு பதிலளிக்கவும்."
    }
  };

  // --- Dynamic State Variables ---
  var currentLang = 'en';
  var currentUser = null;
  var currentArea = "Detecting current location...";
  var currentCoords = null; // Populated by GPS or selected service area
  var isManualLocation = false;
  var isOutsideServiceArea = false;
  var activeServiceArea = null;
  var lastGeocodedCoords = null;
  var lastGeocodedAddress = null;
  var lastLocationUpdateTime = null;

  var currentScreen = 'screen-splash';
  var screenHistory = [];
  var mapInstance = null;
  var userMarker = null;
  var accuracyCircle = null;
  var nearbyLayerGroup = null;
  var routePolyline = null;
  var countdownInterval = null;
  var onboardingIndex = 0;
  var reportSelectedPhotoBase64 = null;
  var forgotUserFound = null;
  var selectedFeedbackRating = 0;
  var currentSheetHelpline = null;
  var lastTipIndex = -1;

  // Municipality Display Titles per Area
  var MUNICIPALITY_TITLES = {
    Gandhigram: { en: "Gandhigram Panchayat Helplines", ta: "காந்திகிராமம் ஊராட்சி உதவி எண்கள்" },
    Dindigul: { en: "Dindigul Corporation Helplines", ta: "திண்டுக்கல் மாநகராட்சி உதவி எண்கள்" },
    Erode: { en: "Erode Corporation Helplines", ta: "ஈரோடு மாநகராட்சி உதவி எண்கள்" },
    Chennai: { en: "Greater Chennai Corporation Helplines", ta: "பெருநகர சென்னை மாநகராட்சி உதவி எண்கள்" },
    Coimbatore: { en: "Coimbatore Corporation Helplines", ta: "கோயம்புத்தூர் மாநகராட்சி உதவி எண்கள்" },
    Madurai: { en: "Madurai Corporation Helplines", ta: "மதுரை மாநகராட்சி உதவி எண்கள்" }
  };

  // Area-Based Sample Helplines (Editable in Admin Portal)
  var DEFAULT_HELPLINES = [
    // Gandhigram
    { id: 'hl-ggm-1', area: 'Gandhigram', title: 'Municipal Grievance Helpline', titleTa: 'ஊராட்சி குறைதீர் உதவி எண்', phone: '+91 451 245 0101', isSample: true },
    { id: 'hl-ggm-2', area: 'Gandhigram', title: 'Zonal Sanitation Inspector', titleTa: 'மண்டல சுகாதார ஆய்வாளர்', phone: '+91 98421 00102', isSample: true },
    { id: 'hl-ggm-3', area: 'Gandhigram', title: 'Control Room', titleTa: 'கட்டுப்பாட்டு அறை', phone: '+91 451 245 0103', isSample: true },
    // Dindigul
    { id: 'hl-dgl-1', area: 'Dindigul', title: 'Municipal Grievance Helpline', titleTa: 'மாநகராட்சி குறைதீர் உதவி எண்', phone: '+91 451 243 0201', isSample: true },
    { id: 'hl-dgl-2', area: 'Dindigul', title: 'Zonal Sanitation Inspector', titleTa: 'மண்டல சுகாதார ஆய்வாளர்', phone: '+91 98422 00202', isSample: true },
    { id: 'hl-dgl-3', area: 'Dindigul', title: 'Control Room', titleTa: 'கட்டுப்பாட்டு அறை', phone: '+91 451 243 0203', isSample: true },
    // Erode
    { id: 'hl-erd-1', area: 'Erode', title: 'Municipal Grievance Helpline', titleTa: 'மாநகராட்சி குறைதீர் உதவி எண்', phone: '+91 424 225 0301', isSample: true },
    { id: 'hl-erd-2', area: 'Erode', title: 'Zonal Sanitation Inspector', titleTa: 'மண்டல சுகாதார ஆய்வாளர்', phone: '+91 98423 00302', isSample: true },
    { id: 'hl-erd-3', area: 'Erode', title: 'Control Room', titleTa: 'கட்டுப்பாட்டு அறை', phone: '+91 424 225 0303', isSample: true },
    // Chennai
    { id: 'hl-chn-1', area: 'Chennai', title: 'Municipal Grievance Helpline', titleTa: 'மாநகராட்சி குறைதீர் உதவி எண்', phone: '+91 44 2530 0401', isSample: true },
    { id: 'hl-chn-2', area: 'Chennai', title: 'Zonal Sanitation Inspector', titleTa: 'மண்டல சுகாதார ஆய்வாளர்', phone: '+91 98401 00402', isSample: true },
    { id: 'hl-chn-3', area: 'Chennai', title: 'Control Room', titleTa: 'கட்டுப்பாட்டு அறை', phone: '+91 44 2530 0403', isSample: true },
    // Coimbatore
    { id: 'hl-cbe-1', area: 'Coimbatore', title: 'Municipal Grievance Helpline', titleTa: 'மாநகராட்சி குறைதீர் உதவி எண்', phone: '+91 422 239 0501', isSample: true },
    { id: 'hl-cbe-2', area: 'Coimbatore', title: 'Zonal Sanitation Inspector', titleTa: 'மண்டல சுகாதார ஆய்வாளர்', phone: '+91 98430 00502', isSample: true },
    { id: 'hl-cbe-3', area: 'Coimbatore', title: 'Control Room', titleTa: 'கட்டுப்பாட்டு அறை', phone: '+91 422 239 0503', isSample: true },
    // Madurai
    { id: 'hl-mdu-1', area: 'Madurai', title: 'Municipal Grievance Helpline', titleTa: 'மாநகராட்சி குறைதீர் உதவி எண்', phone: '+91 452 253 0601', isSample: true },
    { id: 'hl-mdu-2', area: 'Madurai', title: 'Zonal Sanitation Inspector', titleTa: 'மண்டல சுகாதார ஆய்வாளர்', phone: '+91 98425 00602', isSample: true },
    { id: 'hl-mdu-3', area: 'Madurai', title: 'Control Room', titleTa: 'கட்டுப்பாட்டு அறை', phone: '+91 452 253 0603', isSample: true }
  ];

  // National Emergency Fallback Helplines
  var NATIONAL_FALLBACK_HELPLINES = [
    { id: 'nat-police', titleEn: 'Police', titleTa: 'காவல்துறை', phone: '100', isSample: false },
    { id: 'nat-ambulance', titleEn: 'Ambulance', titleTa: 'ஆம்புலன்ஸ்', phone: '108', isSample: false },
    { id: 'nat-fire', titleEn: 'Fire', titleTa: 'தீயணைப்பு', phone: '101', isSample: false }
  ];

  // 6-Question FAQ Content (English & Tamil)
  var FAQ_ITEMS = [
    {
      qEn: "How do I set a reminder?",
      aEn: "Go to Schedule → tap the Alarm (⏰) icon at the top right, choose the waste types and alert lead time (e.g. 30 mins before), and save.",
      qTa: "நினைவூட்டலை எவ்வாறு அமைப்பது?",
      aTa: "அட்டவணை பகுதிக்குச் சென்று → மேலே உள்ள அலாரம் (⏰) குறியீட்டைத் தட்டி, கழிவு வகைகள் மற்றும் நேரத்தைத் தேர்ந்தெடுத்து சேமிக்கவும்."
    },
    {
      qEn: "How do I report a missed pickup?",
      aEn: "Tap 'Report Issue' from Home or the Map card, select 'Missed Collection', attach an optional photo and GPS location, and tap Submit Report.",
      qTa: "விடுபட்ட குப்பை சேகரிப்பை எவ்வாறு புகாரளிப்பது?",
      aTa: "முகப்பு அல்லது வரைபடத்திலிருந்து 'புகார் செய்க' என்பதைத் தட்டி, 'சேகரிப்பு தவறியது' என்பதைத் தேர்ந்தெடுத்து விவரம் மற்றும் புகைப்படத்துடன் சமர்ப்பிக்கவும்."
    },
    {
      qEn: "Why is my area not detected?",
      aEn: "Ensure device Location/GPS is enabled and permission is granted, or tap 'Refresh'. If you are outside supported Tamil Nadu wards, tap 'Set location manually'.",
      qTa: "என் பகுதி ஏன் கண்டறியப்படவில்லை?",
      aTa: "உங்கள் தொலைபேசியில் GPS இயக்கப்பட்டு அனுமதி வழங்கப்பட்டுள்ளதா என சரிபார்க்கவும். ஆதரிக்கப்படும் பகுதிகளுக்கு வெளியே இருந்தால் கைமுறையாகத் தேர்ந்தெடுக்கலாம்."
    },
    {
      qEn: "How do I change my ward?",
      aEn: "Tap the area chip on Home/Map to open the Manual Area Picker, or go to Profile → Edit Profile Details to update your residential area or ward.",
      qTa: "என் வார்டு / பகுதியை எவ்வாறு மாற்றுவது?",
      aTa: "முகப்பு அல்லது வரைபடத்தில் உள்ள பகுதி பட்டையைத் தட்டி புதிய பகுதியைத் தேர்ந்தெடுக்கவும், அல்லது சுயவிவரம் → சுயவிவரத்தை திருத்து என்பதில் மாற்றவும்."
    },
    {
      qEn: "How are eco points earned?",
      aEn: "You earn Eco Citizen points by handing over segregated waste consistently and submitting verified civic sanitation reports.",
      qTa: "சுற்றுச்சூழல் புள்ளிகள் (Eco Points) எவ்வாறு கிடைக்கும்?",
      aTa: "தொடர்ந்து மக்கும் மற்றும் மக்காத குப்பைகளைப் பிரித்துக் கொடுப்பதன் மூலமும், சுகாதாரப் புகார்களைப் பதிவு செய்வதன் மூலமும் புள்ளிகளைப் பெறலாம்."
    },
    {
      qEn: "How do I segregate waste?",
      aEn: "Use Green bin for Wet/food waste, Blue bin for Dry plastic/paper, Yellow for clean Recyclables, and keep Batteries/E-waste separate for special pickups.",
      qTa: "குப்பையை எவ்வாறு பிரிப்பது?",
      aTa: "பச்சைத் தொட்டியில் ஈர/உணவுக் கழிவுகள், நீலத் தொட்டியில் உலர் பிளாஸ்டிக்/காகிதம், மஞ்சள் தொட்டியில் மறுசுழற்சி பொருட்கள் மற்றும் பேட்டரி/மின்-கழிவுகளைத் தனியாக வைக்கவும்."
    }
  ];

  // Random Waste Segregation & Composting Tips
  var ECO_TIPS = [
    {
      en: "Rinse milk packets and plastic food containers before placing them in the Dry bin — dry recyclables fetch higher recovery value.",
      ta: "பால் பாக்கெட்டுகள் மற்றும் பிளாஸ்டிக் டப்பாக்களைக் கழுவி உலர்த்திய பின் உலர் குப்பையில் போடுங்கள் — இது மறுசுழற்சியை எளிதாக்கும்."
    },
    {
      en: "Kitchen vegetable peels and coffee grounds make nutrient-rich compost within 45–60 days when layered with dry leaves.",
      ta: "சமையலறை காய்கறித் தோல்கள் மற்றும் தேயிலைத் தூளை உலர்ந்த இலைகளுடன் சேர்த்தால் 45–60 நாட்களில் சிறந்த இயற்கை உரம் கிடைக்கும்."
    },
    {
      en: "Never discard used AA/lithium batteries with household trash; even one leaking battery can contaminate soil and groundwater.",
      ta: "பயன்படுத்திய பேட்டரிகளைச் சாதாரண குப்பையில் போடாதீர்கள்; ஒரு பேட்டரி கூட நிலத்தடி நீரை மாசுபடுத்தும்."
    },
    {
      en: "Crushing clean PET plastic bottles with the cap screwed back on saves 60% of truck storage space during collection.",
      ta: "சுத்தமான பிளாஸ்டிக் பாட்டில்களை நசுக்கி மூடியைப் போட்டு வைத்தால் சேகரிப்பு வாகனத்தில் 60% இடம் மிச்சமாகும்."
    },
    {
      en: "Wrap broken glass or medical sharps in thick newspaper and mark clearly before handing them to Hazardous collection staff.",
      ta: "உடைந்த கண்ணாடி அல்லது ஊசிகளைத் தடிமனான காகிதத்தில் சுற்றி தெளிவாகக் குறித்து அபாயகர கழிவு ஊழியர்களிடம் ஒப்படையுங்கள்."
    },
    {
      en: "Avoid mixing wet food waste with paper or cardboard — wet paper cannot be recycled and goes straight to landfills.",
      ta: "ஈர உணவுக் கழிவுகளைக் காகிதம் அல்லது அட்டையுடன் கலக்காதீர்கள்; ஈரமான காகிதத்தை மறுசுழற்சி செய்ய முடியாது."
    }
  ];

  // Tamil Nadu Service Areas & Wards with Real Coordinates and Collection Points
  var SERVICE_AREAS = [
    {
      key: "Gandhigram",
      displayName: "Gandhigram, Dindigul, Tamil Nadu",
      wardLabel: "Gandhigram Panchayat • Ward 4",
      lat: 10.2785,
      lon: 77.9378,
      points: [
        { name: "Gandhigram Eco Recycling Hub", type: "Recycling Hub (Plastic & Paper)", lat: 10.2794, lon: 77.9362, color: "#F57F17", icon: "♻️" },
        { name: "Chinnalapatti Rd Wet & Dry Depot", type: "Segregated Compost & Dry Bins", lat: 10.2741, lon: 77.9355, color: "#2E7D32", icon: "🗑️" },
        { name: "Ambathurai Bypass E-Waste Point", type: "E-Waste & Hazardous Dropoff", lat: 10.2835, lon: 77.9421, color: "#616161", icon: "💻" }
      ]
    },
    {
      key: "Dindigul",
      displayName: "Dindigul, Tamil Nadu",
      wardLabel: "Dindigul Corporation • Ward 12",
      lat: 10.3624,
      lon: 77.9695,
      points: [
        { name: "Dindigul Corp. Resource Recovery Center", type: "Recycling Hub", lat: 10.3652, lon: 77.9721, color: "#F57F17", icon: "♻️" },
        { name: "Begambur Micro Composting Center", type: "Wet Waste & Composting", lat: 10.3558, lon: 77.9634, color: "#2E7D32", icon: "🍃" },
        { name: "Dindigul Bus Stand Transfer Point", type: "Dry & E-Waste Dropoff", lat: 10.3608, lon: 77.9776, color: "#1976D2", icon: "📦" }
      ]
    },
    {
      key: "Erode",
      displayName: "Erode, Tamil Nadu",
      wardLabel: "Erode Corporation • Ward 18",
      lat: 11.3410,
      lon: 77.7172,
      points: [
        { name: "Perundurai Rd Micro Composting Center", type: "Wet & Dry Collection Depot", lat: 11.3391, lon: 77.7105, color: "#2E7D32", icon: "🍃" },
        { name: "Brough Road Recyclable Kiosk", type: "Recycling Hub", lat: 11.3446, lon: 77.7218, color: "#F57F17", icon: "♻️" },
        { name: "VOC Park Hazardous & E-Waste Booth", type: "Hazardous & E-Waste", lat: 11.3375, lon: 77.7243, color: "#D32F2F", icon: "⚠️" }
      ]
    },
    {
      key: "Chennai",
      displayName: "Anna Nagar, Chennai, Tamil Nadu",
      wardLabel: "GCC Zone 8 • Anna Nagar",
      lat: 13.0850,
      lon: 80.2101,
      points: [
        { name: "Anna Nagar Tower Park Recycling Hub", type: "Recycling Hub", lat: 13.0847, lon: 80.2116, color: "#F57F17", icon: "♻️" },
        { name: "Shenoy Nagar Micro Composting Center", type: "Wet & Organic Composting", lat: 13.0785, lon: 80.2248, color: "#2E7D32", icon: "🍃" },
        { name: "Tirumangalam E-Waste & Dry Dropoff", type: "E-Waste & Dry Point", lat: 13.0856, lon: 80.1972, color: "#616161", icon: "💻" }
      ]
    },
    {
      key: "Coimbatore",
      displayName: "RS Puram, Coimbatore, Tamil Nadu",
      wardLabel: "CCMC West Zone • RS Puram",
      lat: 11.0086,
      lon: 76.9511,
      points: [
        { name: "DB Road Smart Segregated Bin Hub", type: "Wet & Dry Bins", lat: 11.0098, lon: 76.9527, color: "#2E7D32", icon: "🗑️" },
        { name: "Race Course Zero-Waste Center", type: "Recycling Hub", lat: 11.0012, lon: 76.9739, color: "#F57F17", icon: "♻️" },
        { name: "Gandhipuram E-Waste Collection Booth", type: "E-Waste & Hazardous", lat: 11.0176, lon: 76.9674, color: "#616161", icon: "💻" }
      ]
    },
    {
      key: "Madurai",
      displayName: "KK Nagar, Madurai, Tamil Nadu",
      wardLabel: "Madurai Corp. Zone 2 • KK Nagar",
      lat: 9.9312,
      lon: 78.1444,
      points: [
        { name: "KK Nagar Micro Composting Center", type: "Wet & Composting", lat: 9.9331, lon: 78.1476, color: "#2E7D32", icon: "🍃" },
        { name: "Tallakulam Recycling & Dry Waste Hub", type: "Recycling Hub", lat: 9.9355, lon: 78.1332, color: "#F57F17", icon: "♻️" },
        { name: "Anna Nagar Hazardous & E-Waste Point", type: "Hazardous & E-Waste", lat: 9.9228, lon: 78.1489, color: "#D32F2F", icon: "⚠️" }
      ]
    }
  ];

  // Tamil Nadu Ward & Area Waste Collection Schedules
  var DEFAULT_SCHEDULES = [
    // Gandhigram
    { id: 'sc-ggm-1', area: "Gandhigram", wasteType: "WET", title: "Gandhigram Morning Wet Waste Run", days: "Daily (Mon - Sun)", timeSlot: "06:30 AM - 08:15 AM", vehicle: "TN-57-G-1104", supervisor: "S. Muthukumar", status: "Today" },
    { id: 'sc-ggm-2', area: "Gandhigram", wasteType: "DRY", title: "Gandhigram Dry Plastic & Paper", days: "Tuesday & Friday", timeSlot: "09:00 AM - 11:00 AM", vehicle: "TN-57-G-1108", supervisor: "R. Kavitha", status: "Upcoming" },
    { id: 'sc-ggm-3', area: "Gandhigram", wasteType: "RECYCLABLE", title: "Gandhigram Recyclables Drive", days: "Wednesday", timeSlot: "10:00 AM - 12:30 PM", vehicle: "TN-57-G-1112", supervisor: "P. Selvam", status: "Upcoming" },
    { id: 'sc-ggm-4', area: "Gandhigram", wasteType: "HAZARDOUS", title: "Rural Domestic Hazardous Clearance", days: "Saturday", timeSlot: "08:30 AM - 10:30 AM", vehicle: "TN-57-G-1120", supervisor: "M. Karthik", status: "Upcoming" },
    { id: 'sc-ggm-5', area: "Gandhigram", wasteType: "EWASTE", title: "Gandhigram Monthly E-Waste Van", days: "1st Sunday of Month", timeSlot: "02:30 PM - 05:00 PM", vehicle: "TN-57-G-1125", supervisor: "E-Waste Officer", status: "Upcoming" },

    // Dindigul
    { id: 'sc-dgl-1', area: "Dindigul", wasteType: "WET", title: "Dindigul Corp. Wet Waste Collection", days: "Daily (Mon - Sun)", timeSlot: "06:15 AM - 08:30 AM", vehicle: "TN-57-N-2201", supervisor: "A. Rajendran", status: "Today" },
    { id: 'sc-dgl-2', area: "Dindigul", wasteType: "DRY", title: "Dindigul Ward 12 Dry Waste Pickup", days: "Monday & Thursday", timeSlot: "09:15 AM - 11:45 AM", vehicle: "TN-57-N-2205", supervisor: "K. Meena", status: "Upcoming" },
    { id: 'sc-dgl-3', area: "Dindigul", wasteType: "RECYCLABLE", title: "Begambur & Town Recyclables Run", days: "Wednesday", timeSlot: "10:30 AM - 01:00 PM", vehicle: "TN-57-N-2211", supervisor: "V. Murugan", status: "Upcoming" },
    { id: 'sc-dgl-4', area: "Dindigul", wasteType: "HAZARDOUS", title: "Medical & Domestic Hazardous Van", days: "Saturday", timeSlot: "08:00 AM - 10:30 AM", vehicle: "TN-57-N-2218", supervisor: "Dr. S. Priya", status: "Upcoming" },
    { id: 'sc-dgl-5', area: "Dindigul", wasteType: "EWASTE", title: "Dindigul E-Waste Collection Drive", days: "2nd Sunday of Month", timeSlot: "03:00 PM - 05:30 PM", vehicle: "TN-57-N-2224", supervisor: "R. Aravind", status: "Upcoming" },

    // Erode
    { id: 'sc-erd-1', area: "Erode", wasteType: "WET", title: "Erode Smart Wet Waste Pickup", days: "Daily (Mon - Sun)", timeSlot: "06:30 AM - 08:45 AM", vehicle: "TN-33-C-4402", supervisor: "T. Senthil", status: "Today" },
    { id: 'sc-erd-2', area: "Erode", wasteType: "DRY", title: "Erode Ward 18 Dry Waste Van", days: "Tuesday & Friday", timeSlot: "09:30 AM - 12:00 PM", vehicle: "TN-33-C-4409", supervisor: "N. Deepa", status: "Upcoming" },
    { id: 'sc-erd-3', area: "Erode", wasteType: "RECYCLABLE", title: "Brough Rd Recyclables Collection", days: "Wednesday", timeSlot: "10:00 AM - 01:00 PM", vehicle: "TN-33-C-4414", supervisor: "K. Balaji", status: "Upcoming" },
    { id: 'sc-erd-4', area: "Erode", wasteType: "HAZARDOUS", title: "Hazardous & Battery Disposal Van", days: "Saturday", timeSlot: "08:00 AM - 10:00 AM", vehicle: "TN-33-C-4420", supervisor: "Safety Officer", status: "Upcoming" },
    { id: 'sc-erd-5', area: "Erode", wasteType: "EWASTE", title: "Erode E-Waste Mobile Hub", days: "1st Sunday of Month", timeSlot: "02:00 PM - 05:00 PM", vehicle: "TN-33-C-4428", supervisor: "Tech Recycle Team", status: "Upcoming" },

    // Chennai
    { id: 'sc-chn-1', area: "Chennai", wasteType: "WET", title: "GCC Anna Nagar Wet Waste Run", days: "Daily (Mon - Sun)", timeSlot: "06:00 AM - 08:30 AM", vehicle: "TN-01-G-7810", supervisor: "M. Velmurugan", status: "Today" },
    { id: 'sc-chn-2', area: "Chennai", wasteType: "DRY", title: "GCC Zone 8 Dry Waste Pickup", days: "Tuesday & Friday", timeSlot: "09:00 AM - 11:30 AM", vehicle: "TN-01-G-7814", supervisor: "L. Revathi", status: "Upcoming" },
    { id: 'sc-chn-3', area: "Chennai", wasteType: "RECYCLABLE", title: "Anna Nagar Recyclable Special", days: "Wednesday", timeSlot: "10:00 AM - 01:00 PM", vehicle: "TN-01-G-7821", supervisor: "R. Ganesh", status: "Upcoming" },
    { id: 'sc-chn-4', area: "Chennai", wasteType: "HAZARDOUS", title: "Domestic Hazardous Clearance", days: "Saturday", timeSlot: "08:00 AM - 10:30 AM", vehicle: "TN-01-G-7829", supervisor: "Zone Safety Officer", status: "Upcoming" },
    { id: 'sc-chn-5', area: "Chennai", wasteType: "EWASTE", title: "GCC E-Waste Collection Drive", days: "1st Sunday of Month", timeSlot: "02:00 PM - 05:00 PM", vehicle: "TN-01-G-7835", supervisor: "E-Waste Depot", status: "Upcoming" },

    // Coimbatore
    { id: 'sc-cbe-1', area: "Coimbatore", wasteType: "WET", title: "CCMC RS Puram Wet Waste Run", days: "Daily (Mon - Sun)", timeSlot: "06:30 AM - 08:30 AM", vehicle: "TN-37-C-3102", supervisor: "S. Prabhakaran", status: "Today" },
    { id: 'sc-cbe-2', area: "Coimbatore", wasteType: "DRY", title: "CCMC West Zone Dry Waste", days: "Monday & Thursday", timeSlot: "09:00 AM - 11:30 AM", vehicle: "TN-37-C-3108", supervisor: "G. Anitha", status: "Upcoming" },
    { id: 'sc-cbe-3', area: "Coimbatore", wasteType: "RECYCLABLE", title: "RS Puram Recyclables Van", days: "Wednesday", timeSlot: "10:15 AM - 01:00 PM", vehicle: "TN-37-C-3115", supervisor: "P. Vignesh", status: "Upcoming" },
    { id: 'sc-cbe-4', area: "Coimbatore", wasteType: "HAZARDOUS", title: "Coimbatore Hazardous Pickup", days: "Saturday", timeSlot: "08:30 AM - 10:30 AM", vehicle: "TN-37-C-3121", supervisor: "Safety Desk", status: "Upcoming" },
    { id: 'sc-cbe-5', area: "Coimbatore", wasteType: "EWASTE", title: "CCMC Monthly E-Waste Drive", days: "3rd Sunday of Month", timeSlot: "02:00 PM - 04:30 PM", vehicle: "TN-37-C-3128", supervisor: "E-Waste Cell", status: "Upcoming" },

    // Madurai
    { id: 'sc-mdu-1', area: "Madurai", wasteType: "WET", title: "Madurai KK Nagar Wet Waste Run", days: "Daily (Mon - Sun)", timeSlot: "06:15 AM - 08:15 AM", vehicle: "TN-59-M-5501", supervisor: "K. Pandian", status: "Today" },
    { id: 'sc-mdu-2', area: "Madurai", wasteType: "DRY", title: "Madurai Zone 2 Dry Waste Pickup", days: "Tuesday & Friday", timeSlot: "09:00 AM - 11:30 AM", vehicle: "TN-59-M-5507", supervisor: "S. Mahalakshmi", status: "Upcoming" },
    { id: 'sc-mdu-3', area: "Madurai", wasteType: "RECYCLABLE", title: "Tallakulam & KK Nagar Recyclables", days: "Wednesday", timeSlot: "10:00 AM - 12:45 PM", vehicle: "TN-59-M-5514", supervisor: "M. Saravanan", status: "Upcoming" },
    { id: 'sc-mdu-4', area: "Madurai", wasteType: "HAZARDOUS", title: "Madurai Hazardous Waste Van", days: "Saturday", timeSlot: "08:00 AM - 10:00 AM", vehicle: "TN-59-M-5520", supervisor: "Health Inspector", status: "Upcoming" },
    { id: 'sc-mdu-5', area: "Madurai", wasteType: "EWASTE", title: "Madurai E-Waste Collection Van", days: "1st Sunday of Month", timeSlot: "02:30 PM - 05:00 PM", vehicle: "TN-59-M-5526", supervisor: "E-Waste Team", status: "Upcoming" }
  ];

  // Common item segregation lookup dictionary
  var SEGREGATION_DB = [
    { item: "pizza box", cat: "WET", note: "If soiled with oil/cheese, place in Wet Waste. Clean top lid can go to Dry/Recyclable." },
    { item: "milk packet", cat: "DRY", note: "Rinse with water, let dry completely, then put in Dry Waste." },
    { item: "battery", cat: "HAZARDOUS", note: "Never throw in common trash. Store dry and hand over on Saturday hazardous collection." },
    { item: "medicine", cat: "HAZARDOUS", note: "Expired pills and strips go to Hazardous Waste." },
    { item: "phone charger", cat: "EWASTE", note: "Electronic cables and chargers belong to E-Waste." },
    { item: "vegetable peel", cat: "WET", note: "100% compostable. Place in Green Bin." },
    { item: "plastic bottle", cat: "RECYCLABLE", note: "Crush bottle and put cap on; place in Recyclable/Dry Waste." },
    { item: "newspaper", cat: "RECYCLABLE", note: "Keep dry and bundle for Wednesday recyclable truck." },
    { item: "aluminum can", cat: "RECYCLABLE", note: "Rinse and dispose in Yellow Recyclable bin." },
    { item: "paint can", cat: "HAZARDOUS", note: "Chemical residue is harmful; place in Hazardous Waste." },
    { item: "light bulb", cat: "HAZARDOUS", note: "CFL and fluorescent tubes contain mercury; handle safely in Hazardous Waste." },
    { item: "coconut shell", cat: "WET", note: "Organic yard waste; goes with Wet/Garden waste." }
  ];

  // FNV-1a simple password hash
  function hashPassword(pwd) {
    var hash = 0x811c9dc5;
    for (var i = 0; i < pwd.length; i++) {
      hash ^= pwd.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return ('0000000' + (hash >>> 0).toString(16)).slice(-8);
  }

  // --- LocalStorage Helpers ---
  function getStorage(key, fallback) {
    try {
      var val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn("Storage write failed for " + key, e);
    }
  }

  // Calculate distance in km between two lat/lon points
  function calculateDistance(lat1, lon1, lat2, lon2) {
    var R = 6371; // Earth radius in km
    var dLat = (lat2 - lat1) * Math.PI / 180;
    var dLon = (lon2 - lon1) * Math.PI / 180;
    var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  // --- PART 1: Strict Reverse Geocoding with Nominatim (User Rules) ---
  function reverseGeocode(lat, lon, callback) {
    var roundedLat = lat.toFixed(3);
    var roundedLon = lon.toFixed(3);
    var cacheKey = 'wc_geo_' + roundedLat + '_' + roundedLon;

    // Movement threshold: one request per movement of 100m or more
    if (lastGeocodedCoords && lastGeocodedAddress) {
      var distKm = calculateDistance(lat, lon, lastGeocodedCoords.lat, lastGeocodedCoords.lon);
      if (distKm < 0.1) { // less than 100 meters
        console.log("EcoWasteJS ADDRESS " + lastGeocodedAddress);
        callback(lastGeocodedAddress);
        return;
      }
    }

    // Check localStorage cache (rounded to 3 decimals)
    var cached = getStorage(cacheKey, null);
    if (cached) {
      lastGeocodedCoords = { lat: lat, lon: lon };
      lastGeocodedAddress = cached;
      console.log("EcoWasteJS ADDRESS " + cached);
      callback(cached);
      return;
    }

    // Call Nominatim with jsonv2, zoom=18, addressdetails=1, accept-language=en
    var url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' + encodeURIComponent(lat) + '&lon=' + encodeURIComponent(lon) + '&zoom=18&addressdetails=1&accept-language=en';
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.timeout = 8000;
    xhr.onload = function() {
      if (xhr.status === 200) {
        try {
          var data = JSON.parse(xhr.responseText);
          var formatted = buildAddressFromNominatim(data, lat, lon);
          lastGeocodedCoords = { lat: lat, lon: lon };
          lastGeocodedAddress = formatted;
          setStorage(cacheKey, formatted);
          console.log("EcoWasteJS ADDRESS " + formatted);
          callback(formatted);
        } catch (e) {
          var coordsFallback = lat.toFixed(4) + ", " + lon.toFixed(4);
          console.log("EcoWasteJS ADDRESS " + coordsFallback);
          callback(coordsFallback);
        }
      } else {
        var coordsFallback = lat.toFixed(4) + ", " + lon.toFixed(4);
        console.log("EcoWasteJS ADDRESS " + coordsFallback);
        callback(coordsFallback);
      }
    };
    xhr.onerror = function() {
      var coordsFallback = lat.toFixed(4) + ", " + lon.toFixed(4);
      console.log("EcoWasteJS ADDRESS " + coordsFallback);
      callback(coordsFallback);
    };
    xhr.ontimeout = function() {
      var coordsFallback = lat.toFixed(4) + ", " + lon.toFixed(4);
      console.log("EcoWasteJS ADDRESS " + coordsFallback);
      callback(coordsFallback);
    };
    xhr.send();
  }

  /**
   * Build display name from real response fields in exact order:
   * 1. suburb / neighbourhood / village / hamlet
   * 2. city / town / municipality
   * 3. state_district / county
   * 4. state
   * Never append a fixed city name. Never show only a road code like "CA 20".
   */
  function buildAddressFromNominatim(data, lat, lon) {
    if (!data || !data.address) {
      return lat.toFixed(4) + ", " + lon.toFixed(4);
    }
    var addr = data.address;
    var parts = [];

    // 1. Suburb / neighbourhood / village / hamlet
    var local = addr.suburb || addr.neighbourhood || addr.village || addr.hamlet || addr.residential || "";
    // If local is missing, check road ONLY if it is a real descriptive name (not a bare code like "CA 20")
    if (!local && addr.road && !/^[A-Z0-9\s-]+$/i.test(addr.road.trim())) {
      local = addr.road.trim();
    }
    if (local) {
      parts.push(local);
    }

    // 2. City / town / municipality
    var city = addr.city || addr.town || addr.municipality || "";
    if (city && parts.indexOf(city) === -1) {
      parts.push(city);
    }

    // 3. State_district / county
    var district = addr.state_district || addr.county || "";
    if (district && parts.indexOf(district) === -1) {
      parts.push(district);
    }

    // 4. State
    var state = addr.state || "";
    if (state && parts.indexOf(state) === -1) {
      parts.push(state);
    }

    // If all are missing, return coordinates
    if (parts.length === 0) {
      return lat.toFixed(4) + ", " + lon.toFixed(4);
    }

    return parts.join(", ");
  }

  // --- Service Area Matching & Outside-Area Detection ---
  function findSupportedAreaByCoords(lat, lon) {
    var bestArea = null;
    var bestDist = 999999;
    for (var i = 0; i < SERVICE_AREAS.length; i++) {
      var a = SERVICE_AREAS[i];
      var d = calculateDistance(lat, lon, a.lat, a.lon);
      if (d <= 35 && d < bestDist) { // Within 35 km of a supported Tamil Nadu service area
        bestDist = d;
        bestArea = a;
      }
    }
    return bestArea;
  }

  function findSupportedAreaByName(text) {
    if (!text) return null;
    var clean = text.trim().toLowerCase();
    for (var i = 0; i < SERVICE_AREAS.length; i++) {
      var a = SERVICE_AREAS[i];
      if (clean === a.key.toLowerCase() ||
          clean === a.displayName.toLowerCase() ||
          clean.indexOf(a.key.toLowerCase()) !== -1 ||
          a.displayName.toLowerCase().indexOf(clean) !== -1) {
        return a;
      }
    }
    return null;
  }

  function updateOutsideServiceUI(isOutside) {
    var homeBanner = document.getElementById('home-outside-banner');
    var mapBanner = document.getElementById('map-outside-banner');
    if (homeBanner) homeBanner.style.display = (!isManualLocation && isOutside) ? 'block' : 'none';
    if (mapBanner) mapBanner.style.display = (!isManualLocation && isOutside) ? 'block' : 'none';
  }

  // --- Location Refresh & Telemetry Core ---
  window.refreshUserLocation = function(forceFresh) {
    // If user explicitly asked for a fresh GPS fix, switch out of manual mode
    if (forceFresh && isManualLocation) {
      isManualLocation = false;
      setStorage('wc_location_mode', 'gps');
      localStorage.removeItem('wc_manual_location');
      updateLocationBadges(false);
    }

    // If user is in remembered manual mode and this is an automatic background refresh, keep manual selection
    if (!forceFresh && isManualLocation) {
      return;
    }

    console.log("EcoWasteJS GPS requesting location");
    var mapStatus = document.getElementById('map-status-msg');
    if (mapStatus) mapStatus.textContent = "Acquiring live GPS fix...";

    var timeoutMs = 10000;
    var responded = false;

    function handleSuccess(lat, lon, accuracy, source) {
      if (responded) return;
      responded = true;

      // Ignore async GPS callback if user switched to manual mode in the meantime
      if (isManualLocation) return;

      currentCoords = { lat: lat, lon: lon, accuracy: accuracy, isManual: false };
      isManualLocation = false;
      lastLocationUpdateTime = new Date();
      var timeStr = lastLocationUpdateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      // Log to Logcat: "EcoWasteJS GPS lat,lng,accuracy"
      console.log("EcoWasteJS GPS " + lat + "," + lon + "," + accuracy);

      // Real-time debug telemetry line on Map screen
      var debugLine = document.getElementById('map-debug-line');
      if (debugLine) {
        debugLine.textContent = "Lat: " + lat.toFixed(4) + ", Lng: " + lon.toFixed(4) + ", Accuracy: ±" + Math.round(accuracy) + " m, Updated: " + timeStr;
      }

      updateLocationBadges(false);

      var homeLast = document.getElementById('home-last-updated');
      var mapLast = document.getElementById('map-last-updated');
      if (homeLast) homeLast.textContent = "Updated " + timeStr;
      if (mapLast) mapLast.textContent = "Updated " + timeStr;

      // Check whether live GPS coordinates are inside a supported Tamil Nadu service area
      var matchedByCoords = findSupportedAreaByCoords(lat, lon);

      reverseGeocode(lat, lon, function(address) {
        if (isManualLocation) return;
        currentArea = address;
        var matchedArea = matchedByCoords || findSupportedAreaByName(address);
        if (matchedArea) {
          isOutsideServiceArea = false;
          activeServiceArea = matchedArea;
        } else {
          isOutsideServiceArea = true;
          activeServiceArea = null;
        }
        updateOutsideServiceUI(isOutsideServiceArea);
        updateAllLocationDisplays(address, lat, lon);
        renderHomeTodayStrip();
        if (currentScreen === 'screen-schedule') {
          renderScheduleScreen();
        }
      });

      // Update map marker if map active
      if (mapInstance && window.L) {
        updateUserLocationOnMap(lat, lon, accuracy);
        mapInstance.invalidateSize();
        fetchNearbyDisposalPoints(lat, lon);
      }
    }

    function handleFailure(errCode, errMsg) {
      if (isManualLocation) return;
      console.log("EcoWasteJS GPS error code: " + errCode + ", message: " + errMsg);

      // Attempt native Android fallback via @JavascriptInterface
      if (window.Android && window.Android.getLocation) {
        console.log("EcoWasteJS GPS attempting native Android.getLocation fallback");
        window.Android.getLocation("onNativeLocationResult");
        return;
      } else if (window.AndroidBridge && window.AndroidBridge.getLocation) {
        console.log("EcoWasteJS GPS attempting native AndroidBridge.getLocation fallback");
        window.AndroidBridge.getLocation("onNativeLocationResult");
        return;
      }

      onLocationCompletelyFailed(errCode, errMsg);
    }

    // Try HTML5 navigator.geolocation first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(pos) {
        handleSuccess(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy || 15, "navigator.geolocation");
      }, function(err) {
        handleFailure(err.code, err.message);
      }, {
        enableHighAccuracy: true,
        timeout: timeoutMs,
        maximumAge: forceFresh ? 0 : 5000
      });
    } else {
      handleFailure(2, "Geolocation not supported");
    }
  };

  window.onNativeLocationResult = function(lat, lon, accuracy) {
    if (isManualLocation) return;

    if (lat && lon && lat !== 0.0 && lon !== 0.0) {
      console.log("EcoWasteJS GPS native fallback success: " + lat + "," + lon + "," + accuracy);
      currentCoords = { lat: lat, lon: lon, accuracy: accuracy, isManual: false };
      isManualLocation = false;
      lastLocationUpdateTime = new Date();
      var timeStr = lastLocationUpdateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      console.log("EcoWasteJS GPS " + lat + "," + lon + "," + accuracy);

      var debugLine = document.getElementById('map-debug-line');
      if (debugLine) {
        debugLine.textContent = "Lat: " + lat.toFixed(4) + ", Lng: " + lon.toFixed(4) + ", Accuracy: ±" + Math.round(accuracy) + " m, Updated: " + timeStr;
      }

      updateLocationBadges(false);

      var homeLast = document.getElementById('home-last-updated');
      var mapLast = document.getElementById('map-last-updated');
      if (homeLast) homeLast.textContent = "Updated " + timeStr;
      if (mapLast) mapLast.textContent = "Updated " + timeStr;

      var matchedByCoords = findSupportedAreaByCoords(lat, lon);

      reverseGeocode(lat, lon, function(address) {
        if (isManualLocation) return;
        currentArea = address;
        var matchedArea = matchedByCoords || findSupportedAreaByName(address);
        if (matchedArea) {
          isOutsideServiceArea = false;
          activeServiceArea = matchedArea;
        } else {
          isOutsideServiceArea = true;
          activeServiceArea = null;
        }
        updateOutsideServiceUI(isOutsideServiceArea);
        updateAllLocationDisplays(address, lat, lon);
        renderHomeTodayStrip();
        if (currentScreen === 'screen-schedule') {
          renderScheduleScreen();
        }
      });

      if (mapInstance && window.L) {
        updateUserLocationOnMap(lat, lon, accuracy);
        mapInstance.invalidateSize();
        fetchNearbyDisposalPoints(lat, lon);
      }
    } else {
      onLocationCompletelyFailed(2, "Native GPS fix unavailable");
    }
  };

  function onLocationCompletelyFailed(errCode, errMsg) {
    if (isManualLocation) return;

    var errorText = "Location unavailable (" + errMsg + ")";
    if (errCode === 1) errorText = "Location permission denied. Please allow location in App Settings.";
    else if (errCode === 3) errorText = "GPS location request timed out. Please verify device GPS is enabled.";

    var streetElem = document.getElementById('map-current-street');
    if (streetElem) {
      streetElem.innerHTML = '⚠️ ' + errorText +
        ' <button class="link-btn" onclick="window.refreshUserLocation(true)" style="margin-left:6px;">Retry GPS</button>' +
        ' <button class="link-btn" onclick="window.openManualLocationModal()" style="margin-left:6px;">Set manually</button>';
    }

    var homeArea = document.getElementById('home-area-text');
    if (homeArea) homeArea.textContent = "Location unavailable";

    var mapStatus = document.getElementById('map-status-msg');
    if (mapStatus) mapStatus.textContent = errorText;

    var retryBtn = document.getElementById('btn-map-retry');
    if (retryBtn) retryBtn.style.display = 'inline-block';
  }

  // Visual status indicators for [LIVE GPS] vs [MANUAL] + "Use real location" buttons
  function updateLocationBadges(isManual) {
    var badges = [
      document.getElementById('home-loc-badge'),
      document.getElementById('map-loc-badge'),
      document.getElementById('schedule-loc-badge')
    ];
    for (var i = 0; i < badges.length; i++) {
      var b = badges[i];
      if (!b) continue;
      if (isManual) {
        b.textContent = "✏️ [MANUAL]";
        b.style.background = "#FFF3E0";
        b.style.color = "#E65100";
      } else {
        b.textContent = "📡 LIVE GPS";
        b.style.background = "#E8F5E9";
        b.style.color = "#2E7D32";
      }
    }

    // Show/hide "Use real location" buttons
    var homeReal = document.getElementById('home-btn-use-real');
    var homeSep = document.getElementById('home-use-real-sep');
    var mapReal = document.getElementById('map-btn-use-real');
    var schedReal = document.getElementById('schedule-btn-use-real');

    if (homeReal) homeReal.style.display = isManual ? 'inline-block' : 'none';
    if (homeSep) homeSep.style.display = isManual ? 'inline' : 'none';
    if (mapReal) mapReal.style.display = isManual ? 'inline-block' : 'none';
    if (schedReal) schedReal.style.display = isManual ? 'inline-block' : 'none';
  }

  function getPointsForServiceArea(areaKey) {
    var allPoints = getStorage('wc_collection_points', null);
    if (allPoints && Array.isArray(allPoints)) {
      return allPoints.filter(function(p) {
        return p.area && areaKey && p.area.toLowerCase() === areaKey.toLowerCase();
      });
    }
    for (var i = 0; i < SERVICE_AREAS.length; i++) {
      if (SERVICE_AREAS[i].key.toLowerCase() === String(areaKey).toLowerCase()) {
        return SERVICE_AREAS[i].points || [];
      }
    }
    return [];
  }

  // --- Manual Ward / Area Picker Modal ---
  function renderManualAreaPickerList() {
    var listEl = document.getElementById('manual-areas-list');
    if (!listEl) return;

    var html = '';
    for (var i = 0; i < SERVICE_AREAS.length; i++) {
      var a = SERVICE_AREAS[i];
      var ptsCount = getPointsForServiceArea(a.key).length;
      var isSelected = isManualLocation && activeServiceArea && activeServiceArea.key === a.key;
      var borderStyle = isSelected ? '2px solid var(--primary)' : '1px solid var(--border-light)';
      var bgStyle = isSelected ? 'var(--primary-container)' : 'var(--card-bg)';

      html += '<button type="button" onclick="window.selectManualServiceArea(\'' + a.key + '\')" ' +
        'style="text-align:left; width:100%; padding:10px 12px; border-radius:10px; border:' + borderStyle + '; background:' + bgStyle + '; cursor:pointer; display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
          '<div>' +
            '<div style="font-size:14px; font-weight:700; color:var(--text-main);">📍 ' + a.displayName + '</div>' +
            '<div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">' + a.wardLabel + ' • ' + ptsCount + ' Collection Points</div>' +
          '</div>' +
          '<span style="font-size:12px; font-weight:700; color:var(--primary); white-space:nowrap;">' + (isSelected ? '✓ Active' : 'Select →') + '</span>' +
        '</button>';
    }
    listEl.innerHTML = html;
  }

  window.openManualLocationModal = function() {
    renderManualAreaPickerList();
    var modal = document.getElementById('modal-manual-location');
    var input = document.getElementById('manual-location-input');
    if (input) {
      input.value = (isManualLocation && currentArea && currentArea.indexOf("Detecting") === -1) ? currentArea : '';
    }
    if (modal) modal.classList.add('show');
  };

  window.closeManualLocationModal = function() {
    var modal = document.getElementById('modal-manual-location');
    if (modal) modal.classList.remove('show');
  };

  window.selectManualServiceArea = function(areaKey) {
    window.closeManualLocationModal();
    applyManualLocation(areaKey, false);
  };

  window.handleManualLocationSubmit = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    var input = document.getElementById('manual-location-input');
    var val = input ? input.value.trim() : '';
    if (!val) {
      nativeToast("Please select or enter an area or ward name");
      return;
    }
    window.closeManualLocationModal();
    applyManualLocation(val, false);
  };

  // Requirement 4: Switch back to real live GPS location
  window.useRealLocation = function() {
    window.closeManualLocationModal();
    isManualLocation = false;
    isOutsideServiceArea = false;
    activeServiceArea = null;
    currentCoords = null;
    currentArea = "Detecting current location...";

    setStorage('wc_location_mode', 'gps');
    localStorage.removeItem('wc_manual_location');

    updateLocationBadges(false);
    updateOutsideServiceUI(false);

    var homeArea = document.getElementById('home-area-text');
    if (homeArea) homeArea.textContent = "Detecting current location...";
    var mapStreet = document.getElementById('map-current-street');
    if (mapStreet) mapStreet.textContent = "📍 Detecting live GPS location...";
    var schedLabel = document.getElementById('schedule-area-label');
    if (schedLabel) schedLabel.textContent = "Detecting live GPS location...";

    nativeToast("Switching back to live GPS location...");
    window.refreshUserLocation(true);
  };

  window.switchToLiveGpsFromModal = function() {
    window.useRealLocation();
  };

  function applyManualLocation(manualInput, silent) {
    var matchedArea = findSupportedAreaByName(manualInput);
    var displayName = matchedArea ? matchedArea.displayName : manualInput;
    var saveKey = matchedArea ? matchedArea.key : manualInput;

    isManualLocation = true;
    isOutsideServiceArea = false;
    activeServiceArea = matchedArea;
    currentArea = displayName;
    lastLocationUpdateTime = new Date();
    var timeStr = lastLocationUpdateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    if (matchedArea) {
      currentCoords = { lat: matchedArea.lat, lon: matchedArea.lon, accuracy: 0, isManual: true };
    }

    // Remember last selected area in localStorage
    setStorage('wc_location_mode', 'manual');
    setStorage('wc_manual_location', {
      name: saveKey,
      displayName: displayName,
      lat: matchedArea ? matchedArea.lat : null,
      lon: matchedArea ? matchedArea.lon : null,
      savedAt: Date.now()
    });

    updateLocationBadges(true);
    updateOutsideServiceUI(false);

    var debugLine = document.getElementById('map-debug-line');
    if (debugLine) {
      if (matchedArea) {
        debugLine.textContent = "Manual Area: " + matchedArea.key + " (" + matchedArea.lat.toFixed(4) + ", " + matchedArea.lon.toFixed(4) + ") | Mode: MANUAL | Set: " + timeStr;
      } else {
        debugLine.textContent = "Manual Area: " + displayName + " | Mode: MANUAL | Set: " + timeStr;
      }
    }

    console.log("EcoWasteJS ADDRESS " + displayName + " [Manual]");

    var homeArea = document.getElementById('home-area-text');
    if (homeArea) homeArea.textContent = displayName;

    var mapStreet = document.getElementById('map-current-street');
    if (mapStreet) mapStreet.textContent = "📍 " + displayName;

    var schedLabel = document.getElementById('schedule-area-label');
    if (schedLabel) schedLabel.textContent = displayName;

    var profileWard = document.getElementById('profile-ward');
    if (profileWard) profileWard.textContent = displayName;

    var reportGps = document.getElementById('report-gps-display');
    if (reportGps && matchedArea) {
      reportGps.textContent = "Manual Area: " + displayName + " (" + matchedArea.lat.toFixed(4) + ", " + matchedArea.lon.toFixed(4) + ")";
    }

    var homeLast = document.getElementById('home-last-updated');
    var mapLast = document.getElementById('map-last-updated');
    if (homeLast) homeLast.textContent = "Manual area selected • " + timeStr;
    if (mapLast) mapLast.textContent = "Manual area selected • " + timeStr;

    updateNextCollectionForArea(displayName);
    renderHomeTodayStrip();
    if (currentScreen === 'screen-schedule') {
      renderScheduleScreen();
    }

    // Center the map on the manually selected area and plot its collection points
    if (mapInstance && window.L && matchedArea) {
      if (accuracyCircle) {
        try { mapInstance.removeLayer(accuracyCircle); } catch (err) {}
        accuracyCircle = null;
      }
      if (routePolyline) {
        try { mapInstance.removeLayer(routePolyline); } catch (err) {}
        routePolyline = null;
      }
      mapInstance.setView([matchedArea.lat, matchedArea.lon], 14, { animate: true });
      mapInstance.invalidateSize();
      updateManualAreaMarkerOnMap(matchedArea);
      renderServiceAreaPoints(matchedArea);
    }

    if (!silent) {
      nativeToast("Area set to " + displayName + " [MANUAL]");
    }
  }

  // Update real area name across all screens (Live GPS mode)
  function updateAllLocationDisplays(address, lat, lon) {
    var homeArea = document.getElementById('home-area-text');
    if (homeArea) homeArea.textContent = address;

    var mapStreet = document.getElementById('map-current-street');
    if (mapStreet) mapStreet.textContent = "📍 " + address;

    var schedLabel = document.getElementById('schedule-area-label');
    if (schedLabel) schedLabel.textContent = address;

    var profileWard = document.getElementById('profile-ward');
    if (profileWard) {
      profileWard.textContent = (currentUser && currentUser.area && !isOutsideServiceArea) ? currentUser.area : address;
    }

    var reportGps = document.getElementById('report-gps-display');
    if (reportGps) {
      reportGps.textContent = "Lat: " + lat.toFixed(4) + ", Lon: " + lon.toFixed(4) + " (" + address + ")";
    }

    updateNextCollectionForArea(address);
  }

  function getMatchingSchedulesForArea(areaName) {
    if (!isManualLocation && isOutsideServiceArea) {
      return [];
    }

    var schedules = getStorage('wc_schedules', DEFAULT_SCHEDULES);
    var searchTerms = [];
    if (activeServiceArea && activeServiceArea.key) {
      searchTerms.push(activeServiceArea.key.toLowerCase());
    }
    if (areaName && areaName.indexOf("Detecting") === -1) {
      searchTerms.push(areaName.toLowerCase());
    }
    if (searchTerms.length === 0 && currentUser && currentUser.area) {
      searchTerms.push(currentUser.area.toLowerCase());
    }

    if (searchTerms.length === 0) return [];

    return schedules.filter(function(s) {
      var sArea = s.area.toLowerCase();
      for (var i = 0; i < searchTerms.length; i++) {
        var t = searchTerms[i];
        if (t.indexOf(sArea) !== -1 || sArea.indexOf(t) !== -1) {
          return true;
        }
      }
      return false;
    });
  }

  // Next collection calculation from detected or manually selected area
  function updateNextCollectionForArea(areaName) {
    var homeNextBadge = document.getElementById('home-next-waste-badge');
    var homeCountdownTime = document.getElementById('home-countdown-time');
    var homeCountdownDetails = document.getElementById('home-countdown-details');
    var mapNextBadge = document.getElementById('map-next-badge');
    var mapNextInfo = document.getElementById('map-next-pickup-info');

    // Requirement 2: Outside service areas message in Live GPS mode
    if (!isManualLocation && isOutsideServiceArea) {
      if (homeNextBadge) homeNextBadge.style.display = 'none';
      if (mapNextBadge) mapNextBadge.style.display = 'none';
      if (homeCountdownTime) homeCountdownTime.textContent = "Outside Service Area";
      if (homeCountdownDetails) {
        homeCountdownDetails.innerHTML = '<span>Your location is outside our service areas. Choose your area manually.</span> ' +
          '<button type="button" class="link-btn" onclick="window.openManualLocationModal()" style="color:#FFFFFF; font-weight:700; text-decoration:underline; margin-left:4px;">Choose Area Manually ➔</button>';
      }
      if (mapNextInfo) {
        mapNextInfo.innerHTML = '<span>Your location is outside our service areas. Choose your area manually.</span> ' +
          '<button type="button" class="link-btn" onclick="window.openManualLocationModal()" style="font-size:12px; font-weight:700; margin-left:4px;">Choose Area</button>';
      }
      return;
    }

    if (!areaName || areaName.indexOf("Detecting") !== -1) {
      if (homeCountdownTime) homeCountdownTime.textContent = "Locating your ward schedule...";
      if (mapNextInfo) mapNextInfo.textContent = "Detecting schedule for your location...";
      return;
    }

    var matching = getMatchingSchedulesForArea(areaName);

    if (matching.length > 0) {
      var nextItem = matching[0];
      for (var i = 0; i < matching.length; i++) {
        if (matching[i].status === 'Today') {
          nextItem = matching[i];
          break;
        }
      }
      var wt = WASTE_TYPES[nextItem.wasteType] || WASTE_TYPES.WET;

      if (homeNextBadge) {
        homeNextBadge.style.display = 'inline-flex';
        homeNextBadge.textContent = wt.icon + " " + wt.name;
        homeNextBadge.className = "waste-badge " + wt.badgeClass;
      }
      if (mapNextBadge) {
        mapNextBadge.style.display = 'inline-flex';
        mapNextBadge.textContent = wt.icon + " " + wt.name;
        mapNextBadge.className = "waste-badge " + wt.badgeClass;
      }
      if (homeCountdownTime && (homeCountdownTime.textContent.indexOf("Outside") !== -1 || homeCountdownTime.textContent.indexOf("No schedule") !== -1 || homeCountdownTime.textContent.indexOf("Locating") !== -1)) {
        homeCountdownTime.textContent = "Truck arrives in --h --m";
        updateHomeCountdown();
      }
      if (homeCountdownDetails) {
        homeCountdownDetails.textContent = nextItem.area + ": " + nextItem.title + " • " + nextItem.timeSlot + " (" + nextItem.vehicle + ")";
      }
      if (mapNextInfo) {
        mapNextInfo.innerHTML = "<strong>Next pickup (" + nextItem.area + "):</strong> " + wt.name + " • " + nextItem.timeSlot + " (" + nextItem.days + ")";
      }
    } else {
      if (homeNextBadge) homeNextBadge.style.display = 'none';
      if (mapNextBadge) mapNextBadge.style.display = 'none';
      if (homeCountdownTime) homeCountdownTime.textContent = "No schedule for this area yet";
      if (homeCountdownDetails) {
        homeCountdownDetails.innerHTML = '<button class="link-btn" onclick="window.openManualLocationModal()" style="color:#FFFFFF; font-weight:700;">Choose a supported Tamil Nadu area ➔</button>';
      }
      if (mapNextInfo) {
        mapNextInfo.innerHTML = '<span>No schedule for this area yet.</span> <button class="link-btn" onclick="window.openManualLocationModal()" style="font-size:12px; margin-left:6px;">Choose area</button>';
      }
    }
  }

  // --- Sign Up & Edit Profile GPS Fillers ---
  window.useCurrentLocationForArea = function() {
    nativeToast("Detecting your location...");
    window.refreshUserLocation(true);
    if (currentCoords) {
      reverseGeocode(currentCoords.lat, currentCoords.lon, function(address) {
        var areaInput = document.getElementById('signup-area');
        if (areaInput) {
          areaInput.value = address;
          nativeToast("Location set: " + address);
        }
      });
    } else {
      setTimeout(function() {
        if (currentArea && currentArea.indexOf("Detecting") === -1) {
          var areaInput = document.getElementById('signup-area');
          if (areaInput) areaInput.value = currentArea;
        }
      }, 1500);
    }
  };

  window.useCurrentLocationForEditArea = function() {
    nativeToast("Detecting your location...");
    window.refreshUserLocation(true);
    if (currentCoords) {
      reverseGeocode(currentCoords.lat, currentCoords.lon, function(address) {
        var editInput = document.getElementById('edit-area');
        if (editInput) {
          editInput.value = address;
          nativeToast("Location set: " + address);
        }
      });
    }
  };

  // --- Navigation & Screen Manager ---
  window.navigateTo = function(screenId, addToHistory) {
    if (addToHistory === undefined) addToHistory = true;

    // Strict separation between Citizen and Admin sessions
    if (screenId === 'screen-admin') {
      if (!isAdminSessionValid()) {
        var existingAdminSess = getStorage('adminSession', null);
        if (existingAdminSess) {
          localStorage.removeItem('adminSession');
          nativeToast(currentLang === 'ta' ? "செயலற்ற நிலை காரணமாக நிர்வாக அமர்வு முடிந்தது" : "Admin session expired due to 30 minutes of inactivity");
        }
        screenId = getAdminAccount() ? 'screen-admin-login' : 'screen-admin-setup';
        addToHistory = false;
      }
    } else if (screenId === 'screen-admin-setup') {
      if (getAdminAccount()) {
        screenId = 'screen-admin-login';
        addToHistory = false;
      }
    } else if (screenId === 'screen-admin-login') {
      if (!getAdminAccount()) {
        screenId = 'screen-admin-setup';
        addToHistory = false;
      }
    }

    var screens = document.querySelectorAll('.screen');
    var target = document.getElementById(screenId);

    if (!target) {
      console.warn("Screen not found: " + screenId);
      return;
    }

    if (addToHistory && currentScreen !== screenId && currentScreen !== 'screen-splash') {
      screenHistory.push(currentScreen);
    }

    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.remove('active');
    }
    target.classList.add('active');
    currentScreen = screenId;

    updateBottomNavState(screenId);

    if (screenId === 'screen-home') {
      renderHomeScreen();
    } else if (screenId === 'screen-schedule') {
      renderScheduleScreen();
    } else if (screenId === 'screen-calendar') {
      renderCalendarScreen();
    } else if (screenId === 'screen-reminders') {
      renderRemindersScreen();
    } else if (screenId === 'screen-notifications') {
      renderNotificationsScreen();
    } else if (screenId === 'screen-report') {
      renderReportScreen();
    } else if (screenId === 'screen-map') {
      window.initMapScreen(false);
    } else if (screenId === 'screen-profile') {
      renderProfileScreen();
    } else if (screenId === 'screen-more') {
      renderMoreScreen();
    } else if (screenId === 'screen-admin-setup') {
      resetAdminSetupForm();
    } else if (screenId === 'screen-admin-login') {
      resetAdminLoginForm();
    } else if (screenId === 'screen-admin') {
      touchAdminSessionActivity();
      adminActiveSection = 'dashboard';
      renderAdminScreen();
    }
  };

  window.handleAndroidBack = function() {
    var openSheets = document.querySelectorAll('.bottom-sheet-overlay.show');
    if (openSheets.length > 0) {
      for (var s = 0; s < openSheets.length; s++) {
        openSheets[s].classList.remove('show');
      }
      return true;
    }

    var openModals = document.querySelectorAll('.modal-overlay.show');
    if (openModals.length > 0) {
      for (var i = 0; i < openModals.length; i++) {
        openModals[i].classList.remove('show');
      }
      return true;
    }

    if (currentScreen === 'screen-admin' && adminActiveSection !== 'dashboard') {
      window.openAdminSection('dashboard');
      return true;
    }

    if (currentScreen === 'screen-admin-login' || currentScreen === 'screen-admin-setup') {
      window.navigateTo('screen-login', false);
      return true;
    }

    if (screenHistory.length > 0) {
      var prev = screenHistory.pop();
      window.navigateTo(prev, false);
      return true;
    }
    return false;
  };

  function updateBottomNavState(screenId) {
    var nav = document.getElementById('main-bottom-nav');
    if (!nav) return;

    var noNavScreens = [
      'screen-splash',
      'screen-onboarding',
      'screen-login',
      'screen-signup',
      'screen-logout-confirm',
      'screen-admin-setup',
      'screen-admin-login',
      'screen-admin'
    ];
    if (noNavScreens.indexOf(screenId) !== -1) {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
    }

    var items = nav.querySelectorAll('.nav-item');
    for (var i = 0; i < items.length; i++) items[i].classList.remove('active');

    if (screenId === 'screen-home') {
      var b = document.getElementById('nav-btn-home'); if (b) b.classList.add('active');
    } else if (screenId === 'screen-schedule' || screenId === 'screen-calendar' || screenId === 'screen-reminders') {
      var b = document.getElementById('nav-btn-schedule'); if (b) b.classList.add('active');
    } else if (screenId === 'screen-map') {
      var b = document.getElementById('nav-btn-map'); if (b) b.classList.add('active');
    } else if (screenId === 'screen-profile' || screenId === 'screen-more') {
      var b = document.getElementById('nav-btn-profile'); if (b) b.classList.add('active');
    }
  }

  // --- Password Strength & Visibility ---
  window.togglePasswordVisibility = function(inputId, btn) {
    var input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = '🔒';
    } else {
      input.type = 'password';
      btn.textContent = '👁️';
    }
  };

  window.checkPasswordStrength = function(pwd) {
    var fill = document.getElementById('signup-strength-fill');
    var text = document.getElementById('signup-strength-text');
    if (!fill || !text) return;

    var score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd) || /[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score === 0 || pwd.length === 0) {
      fill.style.width = '0%';
      fill.style.backgroundColor = 'transparent';
      text.textContent = 'Strength';
      text.style.color = 'var(--text-muted)';
    } else if (score <= 2) {
      fill.style.width = '35%';
      fill.style.backgroundColor = '#D32F2F';
      text.textContent = 'Weak';
      text.style.color = '#D32F2F';
    } else if (score === 3) {
      fill.style.width = '70%';
      fill.style.backgroundColor = '#F57C00';
      text.textContent = 'Good';
      text.style.color = '#F57C00';
    } else {
      fill.style.width = '100%';
      fill.style.backgroundColor = '#2E7D32';
      text.textContent = 'Strong';
      text.style.color = '#2E7D32';
    }
  };

  // --- Real Authentication Handlers ---
  window.handleLoginSubmit = function(e) {
    e.preventDefault();

    var idInput = document.getElementById('login-identifier');
    var pwdInput = document.getElementById('login-password');
    var remCheck = document.getElementById('login-remember');
    var errId = document.getElementById('err-login-identifier');
    var errPwd = document.getElementById('err-login-password');
    var btn = document.getElementById('btn-login-submit');
    var spinner = document.getElementById('spinner-login');

    if (errId) errId.classList.remove('show');
    if (errPwd) errPwd.classList.remove('show');

    var identifier = idInput ? idInput.value.trim() : '';
    var password = pwdInput ? pwdInput.value : '';

    var valid = true;
    if (!identifier) {
      if (errId) { errId.textContent = "Enter a valid email or 10-digit phone"; errId.classList.add('show'); }
      valid = false;
    }
    if (!password) {
      if (errPwd) { errPwd.textContent = "Password is required"; errPwd.classList.add('show'); }
      valid = false;
    }

    if (!valid) return;

    if (btn) btn.disabled = true;
    if (spinner) spinner.style.display = 'inline-block';

    setTimeout(function() {
      var users = getStorage('wc_users', []);
      var isEmail = identifier.indexOf('@') !== -1;
      var foundUser = null;

      for (var i = 0; i < users.length; i++) {
        var u = users[i];
        if (isEmail && u.email.toLowerCase() === identifier.toLowerCase()) {
          foundUser = u;
          break;
        } else if (!isEmail && u.phone === identifier) {
          foundUser = u;
          break;
        }
      }

      if (!foundUser) {
        if (errId) { errId.textContent = "Account not found with this email/phone"; errId.classList.add('show'); }
        if (btn) btn.disabled = false;
        if (spinner) spinner.style.display = 'none';
        return;
      }

      var hashed = hashPassword(password);
      if (foundUser.passwordHash !== hashed) {
        if (errPwd) { errPwd.textContent = "Wrong password. Try again or reset."; errPwd.classList.add('show'); }
        if (btn) btn.disabled = false;
        if (spinner) spinner.style.display = 'none';
        return;
      }

      localStorage.removeItem('adminSession');
      currentUser = foundUser;
      currentArea = foundUser.area || currentArea;
      setStorage('wc_session', { userId: foundUser.id, remember: remCheck ? remCheck.checked : false });

      if (btn) btn.disabled = false;
      if (spinner) spinner.style.display = 'none';

      if (idInput) idInput.value = '';
      if (pwdInput) pwdInput.value = '';

      nativeToast("Welcome back, " + foundUser.name + "!");
      window.navigateTo('screen-home');
    }, 450);
  };

  window.handleSignupSubmit = function(e) {
    e.preventDefault();

    var nameInput = document.getElementById('signup-name');
    var emailInput = document.getElementById('signup-email');
    var phoneInput = document.getElementById('signup-phone');
    var areaInput = document.getElementById('signup-area');
    var pwdInput = document.getElementById('signup-password');
    var cpwdInput = document.getElementById('signup-confirm-password');

    var errName = document.getElementById('err-signup-name');
    var errEmail = document.getElementById('err-signup-email');
    var errPhone = document.getElementById('err-signup-phone');
    var errArea = document.getElementById('err-signup-area');
    var errPwd = document.getElementById('err-signup-password');
    var errCpwd = document.getElementById('err-signup-confirm-password');

    var btn = document.getElementById('btn-signup-submit');
    var spinner = document.getElementById('spinner-signup');

    if (errName) errName.classList.remove('show');
    if (errEmail) errEmail.classList.remove('show');
    if (errPhone) errPhone.classList.remove('show');
    if (errArea) errArea.classList.remove('show');
    if (errPwd) errPwd.classList.remove('show');
    if (errCpwd) errCpwd.classList.remove('show');

    var name = nameInput ? nameInput.value.trim() : '';
    var email = emailInput ? emailInput.value.trim() : '';
    var phone = phoneInput ? phoneInput.value.trim().replace(/\D/g, '') : '';
    var area = areaInput ? areaInput.value.trim() : '';
    var pwd = pwdInput ? pwdInput.value : '';
    var cpwd = cpwdInput ? cpwdInput.value : '';

    var valid = true;
    if (!name) {
      if (errName) { errName.textContent = "Full name is required"; errName.classList.add('show'); }
      valid = false;
    }
    if (!email || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
      if (errEmail) { errEmail.textContent = "Enter a valid email address"; errEmail.classList.add('show'); }
      valid = false;
    }
    if (!phone || phone.length !== 10) {
      if (errPhone) { errPhone.textContent = "Enter a valid 10-digit mobile number"; errPhone.classList.add('show'); }
      valid = false;
    }
    if (!area) {
      if (errArea) { errArea.textContent = "Please enter or detect your Area / Ward"; errArea.classList.add('show'); }
      valid = false;
    }
    var hasLetter = /[A-Za-z]/.test(pwd);
    var hasNumber = /[0-9]/.test(pwd);
    if (!pwd || pwd.length < 8 || !hasLetter || !hasNumber) {
      if (errPwd) { errPwd.textContent = "Password must be at least 8 characters with a letter and a number"; errPwd.classList.add('show'); }
      valid = false;
    }
    if (pwd !== cpwd) {
      if (errCpwd) { errCpwd.textContent = "Passwords do not match"; errCpwd.classList.add('show'); }
      valid = false;
    }

    if (!valid) return;

    var users = getStorage('wc_users', []);
    for (var i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === email.toLowerCase()) {
        if (errEmail) { errEmail.textContent = "This email is already registered"; errEmail.classList.add('show'); }
        return;
      }
      if (users[i].phone === phone) {
        if (errPhone) { errPhone.textContent = "This mobile number is already registered"; errPhone.classList.add('show'); }
        return;
      }
    }

    if (btn) btn.disabled = true;
    if (spinner) spinner.style.display = 'inline-block';

    setTimeout(function() {
      var newUser = {
        id: 'usr_' + Date.now(),
        name: name,
        email: email,
        phone: phone,
        area: area,
        passwordHash: hashPassword(pwd),
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      setStorage('wc_users', users);

      localStorage.removeItem('adminSession');
      currentUser = newUser;
      currentArea = newUser.area;
      setStorage('wc_session', { userId: newUser.id, remember: true });

      var userNotifs = [
        { id: 'notif-1', title: 'Welcome to Clean City!', body: 'Your collection schedule for ' + area + ' is active.', time: 'Just now', unread: true },
        { id: 'notif-2', title: 'Morning Pickup Alert', body: 'Wet waste collection vehicle runs daily morning.', time: '10 mins ago', unread: true },
        { id: 'notif-3', title: 'Segregation Star Points', body: 'Earn 10 eco points daily by handing over segregated waste.', time: '1 hour ago', unread: true }
      ];
      setStorage('wc_notifs_' + newUser.id, userNotifs);
      setStorage('wc_eco_' + newUser.id, { points: 100, streak: 1 });

      if (btn) btn.disabled = false;
      if (spinner) spinner.style.display = 'none';

      if (nameInput) nameInput.value = '';
      if (emailInput) emailInput.value = '';
      if (phoneInput) phoneInput.value = '';
      if (pwdInput) pwdInput.value = '';
      if (cpwdInput) cpwdInput.value = '';

      nativeToast("Account created successfully!");
      nativeNotification("Welcome " + name + "!", "Your waste collection schedule is ready.");

      window.navigateTo('screen-home');
    }, 500);
  };

  // --- Forgot Password Flow ---
  window.openForgotPasswordModal = function() {
    forgotUserFound = null;
    var modal = document.getElementById('modal-forgot-password');
    var idInput = document.getElementById('forgot-identifier');
    var newPwdGroup = document.getElementById('forgot-new-pwd-group');
    var errId = document.getElementById('err-forgot-identifier');
    var errNew = document.getElementById('err-forgot-new-pwd');
    var submitBtn = document.getElementById('btn-forgot-submit');

    if (idInput) { idInput.value = ''; idInput.disabled = false; }
    if (newPwdGroup) newPwdGroup.style.display = 'none';
    if (errId) errId.classList.remove('show');
    if (errNew) errNew.classList.remove('show');
    if (submitBtn) submitBtn.textContent = 'Verify Account';
    if (modal) modal.classList.add('show');
  };

  window.closeForgotPasswordModal = function() {
    var modal = document.getElementById('modal-forgot-password');
    if (modal) modal.classList.remove('show');
  };

  window.handleForgotPasswordSubmit = function(e) {
    e.preventDefault();
    var idInput = document.getElementById('forgot-identifier');
    var newPwdInput = document.getElementById('forgot-new-password');
    var newPwdGroup = document.getElementById('forgot-new-pwd-group');
    var errId = document.getElementById('err-forgot-identifier');
    var errNew = document.getElementById('err-forgot-new-pwd');
    var submitBtn = document.getElementById('btn-forgot-submit');

    if (errId) errId.classList.remove('show');
    if (errNew) errNew.classList.remove('show');

    var identifier = idInput ? idInput.value.trim() : '';

    if (!forgotUserFound) {
      if (!identifier) {
        if (errId) { errId.textContent = "Please enter your registered email or phone"; errId.classList.add('show'); }
        return;
      }
      var users = getStorage('wc_users', []);
      var isEmail = identifier.indexOf('@') !== -1;
      for (var i = 0; i < users.length; i++) {
        if ((isEmail && users[i].email.toLowerCase() === identifier.toLowerCase()) ||
            (!isEmail && users[i].phone === identifier)) {
          forgotUserFound = users[i];
          break;
        }
      }

      if (!forgotUserFound) {
        if (errId) { errId.textContent = "Account not found with this email/phone"; errId.classList.add('show'); }
        return;
      }

      if (newPwdGroup) newPwdGroup.style.display = 'block';
      if (submitBtn) submitBtn.textContent = 'Set New Password';
      if (idInput) idInput.disabled = true;
      nativeToast("Account verified for " + forgotUserFound.name);
    } else {
      var newPwd = newPwdInput ? newPwdInput.value : '';
      var hasLetter = /[A-Za-z]/.test(newPwd);
      var hasNumber = /[0-9]/.test(newPwd);
      if (!newPwd || newPwd.length < 8 || !hasLetter || !hasNumber) {
        if (errNew) { errNew.textContent = "Password must be at least 8 chars with letter & number"; errNew.classList.add('show'); }
        return;
      }

      var users = getStorage('wc_users', []);
      for (var j = 0; j < users.length; j++) {
        if (users[j].id === forgotUserFound.id) {
          users[j].passwordHash = hashPassword(newPwd);
          break;
        }
      }
      setStorage('wc_users', users);
      window.closeForgotPasswordModal();
      nativeToast("Password reset successfully! Please login.");
    }
  };

  // --- Home Screen Rendering ---
  function renderHomeScreen() {
    if (!currentUser) return;

    var nameElem = document.getElementById('home-greeting-name');
    var areaElem = document.getElementById('home-area-text');
    var notifBadge = document.getElementById('notif-badge-dot');

    if (nameElem) nameElem.textContent = "Hello, " + currentUser.name + " 👋";
    if (areaElem) areaElem.textContent = currentArea;

    updateLocationBadges(isManualLocation);
    updateOutsideServiceUI(isOutsideServiceArea);

    var notifs = syncAnnouncementsToUserNotifs(currentUser);
    var hasUnread = false;
    for (var i = 0; i < notifs.length; i++) {
      if (notifs[i].unread) { hasUnread = true; break; }
    }
    if (notifBadge) notifBadge.style.display = hasUnread ? 'block' : 'none';

    updateNextCollectionForArea(currentArea);
    updateHomeCountdown();
    if (countdownInterval) clearInterval(countdownInterval);
    countdownInterval = setInterval(updateHomeCountdown, 1000);

    renderHomeTodayStrip();

    var eco = getStorage('wc_eco_' + currentUser.id, { points: 140, streak: 4 });
    var streakText = document.getElementById('home-streak-text');
    var pointsText = document.getElementById('home-points-text');
    if (streakText) streakText.textContent = "🔥 " + eco.streak + " Days Segregation Streak";
    if (pointsText) pointsText.textContent = eco.points + " Eco Points Earned • Star Citizen";

    // Only fetch live GPS if user hasn't chosen manual mode
    if (!isManualLocation) {
      window.refreshUserLocation(false);
    }
  }

  function updateHomeCountdown() {
    var timeElem = document.getElementById('home-countdown-time');
    if (!timeElem) return;

    var now = new Date();
    var target = new Date();
    target.setHours(7, 30, 0, 0);
    if (now > target) {
      target.setDate(target.getDate() + 1);
    }
    var diff = target - now;
    var hours = Math.floor(diff / (1000 * 60 * 60));
    var mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    var secs = Math.floor((diff % (1000 * 60)) / 1000);

    // Only update countdown text if we have an active schedule inside a supported service area
    if (timeElem.textContent.indexOf("No schedule") === -1 &&
        timeElem.textContent.indexOf("Locating") === -1 &&
        timeElem.textContent.indexOf("Outside Service Area") === -1) {
      timeElem.textContent = "Truck arrives in " + hours + "h " + mins + "m " + (secs < 10 ? '0' : '') + secs + "s";
    }

    var stepDepot = document.getElementById('step-not-started');
    var stepOnWay = document.getElementById('step-on-way');
    var stepArrived = document.getElementById('step-arrived');
    var stepDone = document.getElementById('step-completed');
    var lineArrive = document.getElementById('line-to-arrive');

    if (hours < 1) {
      if (mins < 15) {
        if (stepOnWay) stepOnWay.className = 'status-step done';
        if (stepArrived) stepArrived.className = 'status-step active';
        if (lineArrive) lineArrive.className = 'status-line fill';
      } else {
        if (stepOnWay) stepOnWay.className = 'status-step active';
        if (stepArrived) stepArrived.className = 'status-step';
        if (lineArrive) lineArrive.className = 'status-line';
      }
    }
  }

  function renderHomeTodayStrip() {
    var container = document.getElementById('home-today-strip');
    if (!container) return;

    if (!isManualLocation && isOutsideServiceArea) {
      container.innerHTML = '<div class="info-card" style="margin:0; width:100%; background:#FFF8E1; border:1px solid #FFB300; padding:12px;">' +
        '<div style="font-size:13px; font-weight:700; color:#5D4037; margin-bottom:6px;">Your location is outside our service areas. Choose your area manually.</div>' +
        '<button type="button" class="btn-primary btn-sm" onclick="window.openManualLocationModal()" style="padding:6px 12px; font-size:12px;">📍 Choose Area Manually</button>' +
      '</div>';
      return;
    }

    var areaSchedules = getMatchingSchedulesForArea(currentArea);
    if (areaSchedules.length === 0) {
      container.innerHTML = '<div class="info-card" style="margin:0; width:100%; padding:12px; font-size:12.5px; color:var(--text-muted);">' +
        'No schedule found for this location yet. <button type="button" class="link-btn" onclick="window.openManualLocationModal()" style="font-weight:700;">Choose service area</button>' +
      '</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < areaSchedules.length; i++) {
      var s = areaSchedules[i];
      var wt = WASTE_TYPES[s.wasteType] || WASTE_TYPES.WET;
      var statusColor = s.status === 'Today' ? 'var(--status-today)' : 'var(--status-upcoming)';
      html += '<div class="waste-strip-card" onclick="window.navigateTo(\'screen-schedule\')">' +
        '<div class="waste-icon">' + wt.icon + '</div>' +
        '<div class="waste-title" style="color:' + wt.color + ';">' + wt.name + '</div>' +
        '<div class="waste-time">' + s.timeSlot + '</div>' +
        '<div class="waste-status" style="color:' + statusColor + ';">● ' + s.days + '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  }

  // --- Schedule Screen Rendering ---
  var currentScheduleTypeFilter = 'ALL';

  window.setScheduleTypeFilter = function(type, btn) {
    currentScheduleTypeFilter = type;
    var chips = document.querySelectorAll('#schedule-chips-bar .chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.remove('active');
    if (btn) btn.classList.add('active');
    renderScheduleScreen();
  };

  window.filterScheduleList = function() {
    renderScheduleScreen();
  };

  function renderScheduleScreen() {
    var container = document.getElementById('schedule-cards-container');
    if (!container) return;

    var schedLabel = document.getElementById('schedule-area-label');
    if (schedLabel) schedLabel.textContent = currentArea;
    updateLocationBadges(isManualLocation);

    if (!isManualLocation && isOutsideServiceArea) {
      container.innerHTML = '<div class="info-card" style="margin:12px 0; text-align:center; padding:24px 16px; background:#FFF8E1; border:1px solid #FFB300;">' +
        '<div style="font-size:32px; margin-bottom:8px;">📍</div>' +
        '<div style="font-size:15px; font-weight:700; color:#5D4037; margin-bottom:6px;">Your location is outside our service areas. Choose your area manually.</div>' +
        '<div style="font-size:12.5px; color:#6D4C41; margin-bottom:14px;">Select a Tamil Nadu service area (Gandhigram, Dindigul, Erode, Chennai, Coimbatore, Madurai) to view schedules.</div>' +
        '<button type="button" class="btn-primary btn-sm" onclick="window.openManualLocationModal()">Choose Area Manually</button>' +
      '</div>';
      return;
    }

    var searchInput = document.getElementById('schedule-search-input');
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    var list = getMatchingSchedulesForArea(currentArea);
    if (list.length === 0) {
      list = getStorage('wc_schedules', DEFAULT_SCHEDULES);
    }

    if (currentScheduleTypeFilter !== 'ALL') {
      list = list.filter(function(s) { return s.wasteType === currentScheduleTypeFilter; });
    }

    if (query) {
      list = list.filter(function(s) {
        return s.title.toLowerCase().indexOf(query) !== -1 ||
               s.days.toLowerCase().indexOf(query) !== -1 ||
               s.area.toLowerCase().indexOf(query) !== -1 ||
               s.wasteType.toLowerCase().indexOf(query) !== -1;
      });
    }

    if (list.length === 0) {
      container.innerHTML = '<div style="text-align:center; padding:30px; color:var(--text-muted);">' +
        '<div style="font-size:36px; margin-bottom:8px;">🔍</div>' +
        'No collections found matching your search.<br>Try clearing filters or adding schedules in Admin.' +
      '</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      var wt = WASTE_TYPES[s.wasteType] || WASTE_TYPES.WET;
      var statusBadge = s.status === 'Today'
        ? '<span style="background:var(--wet-bg); color:var(--wet-color); padding:3px 8px; border-radius:12px; font-weight:700; font-size:11px;">TODAY</span>'
        : '<span style="background:var(--surface-variant); color:var(--text-muted); padding:3px 8px; border-radius:12px; font-weight:600; font-size:11px;">UPCOMING</span>';

      html += '<div class="schedule-card" style="border-left:4px solid ' + wt.color + ';">' +
        '<div class="schedule-card-top">' +
          '<div class="schedule-card-title">' +
            '<span>' + wt.icon + '</span>' +
            '<span>' + s.title + '</span>' +
          '</div>' +
          statusBadge +
        '</div>' +
        '<div class="schedule-card-body">' +
          '<div>📍 <strong>Ward/Area:</strong> ' + s.area + '</div>' +
          '<div>📅 <strong>Days:</strong> ' + s.days + '</div>' +
          '<div>⏰ <strong>Time:</strong> ' + s.timeSlot + '</div>' +
          '<div>🚛 <strong>Vehicle:</strong> ' + s.vehicle + ' • ' + s.supervisor + '</div>' +
          '<div style="font-size:12px; color:' + wt.color + '; margin-top:4px;">' + wt.desc + '</div>' +
        '</div>' +
        '<div class="schedule-card-footer">' +
          '<button class="link-btn" onclick="window.shareItemSchedule(\'' + s.id + '\')">📲 Share via WhatsApp</button>' +
          '<button class="link-btn" onclick="window.navigateTo(\'screen-reminders\')">⏰ Set Alert</button>' +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  }

  window.shareCurrentSchedule = function() {
    var matching = getMatchingSchedulesForArea(currentArea);
    if (matching.length === 0) {
      nativeToast("Please select a Tamil Nadu service area first to share its schedule.");
      return;
    }
    var text = "🚛 Waste Collection Schedule (" + currentArea + "):\n";
    for (var i = 0; i < matching.length; i++) {
      var s = matching[i];
      var wt = WASTE_TYPES[s.wasteType] || WASTE_TYPES.WET;
      text += "• " + wt.name + ": " + s.days + " (" + s.timeSlot + ")\n";
    }
    text += "Please keep waste segregated!";
    if (window.AndroidBridge && window.AndroidBridge.shareSchedule) {
      window.AndroidBridge.shareSchedule(text);
    } else {
      nativeToast("Schedule copied for sharing!");
    }
  };

  window.shareItemSchedule = function(id) {
    var schedules = getStorage('wc_schedules', DEFAULT_SCHEDULES);
    var item = schedules.filter(function(s) { return s.id === id; })[0];
    if (!item) return;
    var text = "🚛 Waste Collection Alert (" + item.area + "):\n" +
      item.title + "\n" +
      "Days: " + item.days + "\n" +
      "Time: " + item.timeSlot + "\n" +
      "Vehicle: " + item.vehicle;
    if (window.AndroidBridge && window.AndroidBridge.shareSchedule) {
      window.AndroidBridge.shareSchedule(text);
    } else {
      nativeToast("Schedule details copied!");
    }
  };

  // --- Calendar Screen (Screen 7) ---
  var calCurrentDate = new Date();
  var calSelectedDay = calCurrentDate.getDate();

  window.changeCalendarMonth = function(delta) {
    calCurrentDate.setMonth(calCurrentDate.getMonth() + delta);
    renderCalendarScreen();
  };

  function renderCalendarScreen() {
    var monthLabel = document.getElementById('calendar-month-year-label');
    var matrix = document.getElementById('calendar-days-matrix');
    if (!matrix || !monthLabel) return;

    var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var year = calCurrentDate.getFullYear();
    var month = calCurrentDate.getMonth();

    monthLabel.textContent = monthNames[month] + " " + year;

    var firstDayIndex = new Date(year, month, 1).getDay();
    var daysInMonth = new Date(year, month + 1, 0).getDate();

    var today = new Date();
    var isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

    var html = '';
    for (var b = 0; b < firstDayIndex; b++) {
      html += '<div style="background:transparent; border:none;"></div>';
    }

    for (var d = 1; d <= daysInMonth; d++) {
      var isToday = isCurrentMonth && today.getDate() === d;
      var isSelected = d === calSelectedDay;
      var cellClass = 'calendar-cell' + (isSelected ? ' selected' : '') + (isToday ? ' today' : '');

      var dayOfWeek = new Date(year, month, d).getDay();
      var dotsHtml = '<div class="dots-row">';
      dotsHtml += '<span class="cal-dot" style="background:var(--wet-color);" title="Wet Waste"></span>';
      if (dayOfWeek === 2 || dayOfWeek === 5) {
        dotsHtml += '<span class="cal-dot" style="background:var(--dry-color);" title="Dry Waste"></span>';
      }
      if (dayOfWeek === 3) {
        dotsHtml += '<span class="cal-dot" style="background:var(--recyclable-color);" title="Recyclables"></span>';
      }
      if (dayOfWeek === 6) {
        dotsHtml += '<span class="cal-dot" style="background:var(--hazardous-color);" title="Hazardous"></span>';
      }
      if (dayOfWeek === 0 && d <= 7) {
        dotsHtml += '<span class="cal-dot" style="background:var(--ewaste-color);" title="E-Waste"></span>';
      }
      dotsHtml += '</div>';

      html += '<div class="' + cellClass + '" onclick="window.selectCalendarDay(' + d + ')">' +
        '<span style="font-size:13px; font-weight:700;">' + d + '</span>' +
        dotsHtml +
      '</div>';
    }
    matrix.innerHTML = html;

    renderCalendarDayPickups();
  }

  window.selectCalendarDay = function(day) {
    calSelectedDay = day;
    renderCalendarScreen();
  };

  function renderCalendarDayPickups() {
    var heading = document.getElementById('calendar-selected-date-heading');
    var container = document.getElementById('calendar-date-pickups-container');
    if (!container || !heading) return;

    var year = calCurrentDate.getFullYear();
    var month = calCurrentDate.getMonth();
    var dateObj = new Date(year, month, calSelectedDay);
    var dayOfWeek = dateObj.getDay();
    var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    heading.textContent = dayNames[dayOfWeek] + ", " + calSelectedDay + " " + monthNames[month] + " Collections";

    var pickups = [];
    pickups.push({ type: 'WET', time: '06:30 AM - 08:30 AM', desc: 'Door-to-door green compostable wet waste pickup' });
    if (dayOfWeek === 2 || dayOfWeek === 5) {
      pickups.push({ type: 'DRY', time: '09:00 AM - 11:30 AM', desc: 'Clean dry plastic, paper & cardboard pickup' });
    }
    if (dayOfWeek === 3) {
      pickups.push({ type: 'RECYCLABLE', time: '10:00 AM - 01:00 PM', desc: 'High-grade recyclable items & bottles collection' });
    }
    if (dayOfWeek === 6) {
      pickups.push({ type: 'HAZARDOUS', time: '08:00 AM - 10:30 AM', desc: 'Sanitary pads, expired medicines, chemical containers' });
    }
    if (dayOfWeek === 0 && calSelectedDay <= 7) {
      pickups.push({ type: 'EWASTE', time: '02:00 PM - 05:00 PM', desc: 'Old electronics, chargers & mobile battery drive' });
    }

    var html = '';
    for (var i = 0; i < pickups.length; i++) {
      var p = pickups[i];
      var wt = WASTE_TYPES[p.type];
      html += '<div class="info-card" style="margin:0; border-left:4px solid ' + wt.color + '; display:flex; justify-content:space-between; align-items:center;">' +
        '<div>' +
          '<div style="font-weight:700; font-size:14px; color:' + wt.color + ';">' + wt.icon + ' ' + wt.name + '</div>' +
          '<div style="font-size:12px; color:var(--text-muted);">' + p.desc + '</div>' +
        '</div>' +
        '<div style="font-size:12.5px; font-weight:700; white-space:nowrap;">' + p.time + '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  }

  // --- Reminders Screen (Screen 8) ---
  window.saveReminderConfig = function() {
    if (!currentUser) return;
    var config = {
      wet: document.getElementById('rem-wet') ? document.getElementById('rem-wet').checked : true,
      dry: document.getElementById('rem-dry') ? document.getElementById('rem-dry').checked : true,
      rec: document.getElementById('rem-rec') ? document.getElementById('rem-rec').checked : true,
      haz: document.getElementById('rem-haz') ? document.getElementById('rem-haz').checked : true,
      ewaste: document.getElementById('rem-ewaste') ? document.getElementById('rem-ewaste').checked : true,
      time: document.getElementById('reminder-time-select') ? document.getElementById('reminder-time-select').value : '30',
      repeat: document.getElementById('reminder-repeat-select') ? document.getElementById('reminder-repeat-select').value : 'scheduled'
    };
    setStorage('wc_reminders_' + currentUser.id, config);
    nativeToast("Reminder settings saved");
  };

  function renderRemindersScreen() {
    if (!currentUser) return;
    var config = getStorage('wc_reminders_' + currentUser.id, {
      wet: true, dry: true, rec: true, haz: true, ewaste: true, time: '30', repeat: 'scheduled'
    });
    var rw = document.getElementById('rem-wet'); if (rw) rw.checked = config.wet;
    var rd = document.getElementById('rem-dry'); if (rd) rd.checked = config.dry;
    var rr = document.getElementById('rem-rec'); if (rr) rr.checked = config.rec;
    var rh = document.getElementById('rem-haz'); if (rh) rh.checked = config.haz;
    var re = document.getElementById('rem-ewaste'); if (re) re.checked = config.ewaste;
    var rt = document.getElementById('reminder-time-select'); if (rt) rt.value = config.time;
    var rp = document.getElementById('reminder-repeat-select'); if (rp) rp.value = config.repeat;
  }

  window.testNativeNotification = function() {
    var title = "Truck Arriving Soon 🚛";
    var body = "Collection vehicle is approaching your street for segregated waste pickup.";
    nativeNotification(title, body);
    nativeToast("Test notification sent!");
  };

  // --- Notifications Screen (Screen 9) ---
  function syncAnnouncementsToUserNotifs(userObj) {
    if (!userObj || !userObj.id) return [];
    var key = 'wc_notifs_' + userObj.id;
    var notifs = getStorage(key, [
      { id: 'n1', title: 'Garbage truck arriving in 15 mins', body: 'Morning wet waste collection vehicle is on your road.', time: '06:15 AM', unread: true },
      { id: 'n2', title: 'Dry waste tomorrow, keep it segregated', body: 'Tuesday dry waste collection: keep plastic and cartons dry.', time: 'Yesterday', unread: false },
      { id: 'n3', title: 'Holiday: no collection on Sunday', body: 'Sanitation workers festival leave observed on Sunday.', time: '2 days ago', unread: false }
    ]);

    var announcements = getStorage('wc_announcements', []);
    if (announcements && announcements.length > 0) {
      var existingIds = {};
      for (var k = 0; k < notifs.length; k++) {
        if (notifs[k].annId) existingIds[notifs[k].annId] = true;
      }
      var userAreaStr = String(userObj.area || '').toLowerCase();
      var added = false;
      for (var i = announcements.length - 1; i >= 0; i--) {
        var a = announcements[i];
        if (existingIds[a.id]) continue;
        var targetArea = String(a.area || 'All Areas').toLowerCase();
        var matches = (targetArea === 'all areas') ||
                      (userAreaStr && (userAreaStr.indexOf(targetArea) !== -1 || targetArea.indexOf(userAreaStr) !== -1));
        if (matches) {
          notifs.unshift({
            id: 'notif-ann-' + a.id,
            annId: a.id,
            title: '📢 ' + a.title,
            body: a.message + (a.date ? ' (' + a.date + ')' : ''),
            time: a.date || 'Today',
            unread: true
          });
          added = true;
        }
      }
      if (added) {
        setStorage(key, notifs);
      }
    }
    return notifs;
  }

  function renderNotificationsScreen() {
    if (!currentUser) return;
    var listToday = document.getElementById('notifications-today-list');
    var listEarlier = document.getElementById('notifications-earlier-list');
    if (!listToday || !listEarlier) return;

    var notifs = syncAnnouncementsToUserNotifs(currentUser);

    var todayHtml = '';
    var earlierHtml = '';

    for (var i = 0; i < notifs.length; i++) {
      var n = notifs[i];
      var card = '<div class="notification-card' + (n.unread ? ' unread' : '') + '">' +
        '<div style="font-size:22px;">🔔</div>' +
        '<div style="flex:1;">' +
          '<div style="font-weight:700; font-size:14px; margin-bottom:2px;">' + escapeHtml(n.title) + '</div>' +
          '<div style="font-size:12.5px; color:var(--text-main); margin-bottom:4px;">' + escapeHtml(n.body) + '</div>' +
          '<div style="font-size:11px; color:var(--text-muted);">' + escapeHtml(n.time) + '</div>' +
        '</div>' +
      '</div>';

      if (n.time && (n.time.indexOf('Yesterday') !== -1 || n.time.indexOf('days') !== -1 || n.time.indexOf('hour') !== -1)) {
        earlierHtml += card;
      } else {
        todayHtml += card;
      }
    }

    listToday.innerHTML = todayHtml || '<div style="font-size:13px; color:var(--text-muted);">No new alerts today.</div>';
    listEarlier.innerHTML = earlierHtml || '<div style="font-size:13px; color:var(--text-muted);">No earlier notifications.</div>';
  }

  window.markAllNotificationsRead = function() {
    if (!currentUser) return;
    var notifs = getStorage('wc_notifs_' + currentUser.id, []);
    for (var i = 0; i < notifs.length; i++) notifs[i].unread = false;
    setStorage('wc_notifs_' + currentUser.id, notifs);
    renderNotificationsScreen();
    var dot = document.getElementById('notif-badge-dot');
    if (dot) dot.style.display = 'none';
    nativeToast("All notifications marked as read");
  };

  // --- Guidelines Search (Screen 10) ---
  window.searchSegregationItem = function(query) {
    var resultBox = document.getElementById('guidelines-search-result');
    if (!resultBox) return;

    var q = query.trim().toLowerCase();
    if (!q) {
      resultBox.style.display = 'none';
      return;
    }

    var matches = SEGREGATION_DB.filter(function(item) {
      return item.item.indexOf(q) !== -1;
    });

    if (matches.length > 0) {
      var m = matches[0];
      var wt = WASTE_TYPES[m.cat] || WASTE_TYPES.WET;
      resultBox.innerHTML = '<div style="background:var(--surface-variant); border-left:4px solid ' + wt.color + '; padding:10px 12px; border-radius:8px;">' +
        '<div style="font-weight:700; font-size:14px; color:' + wt.color + ';">' + wt.icon + ' Goes to: ' + wt.name + '</div>' +
        '<div style="font-size:12.5px; margin-top:3px; color:var(--text-main);">' + m.note + '</div>' +
      '</div>';
      resultBox.style.display = 'block';
    } else {
      resultBox.innerHTML = '<div style="background:var(--surface-variant); padding:10px 12px; border-radius:8px; font-size:12.5px; color:var(--text-muted);">' +
        'Not found in instant guide. If organic/food, use Green Bin. If clean plastic/paper, use Blue Bin. If battery/chemicals, use Red Bin.' +
      '</div>';
      resultBox.style.display = 'block';
    }
  };

  // --- Report Issue Screen (Screen 11) ---
  window.handlePhotoSelected = function(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function(evt) {
      reportSelectedPhotoBase64 = evt.target.result;
      var previewWrap = document.getElementById('report-photo-preview-wrap');
      var previewImg = document.getElementById('report-photo-preview');
      if (previewWrap && previewImg) {
        previewImg.src = reportSelectedPhotoBase64;
        previewWrap.style.display = 'block';
      }
    };
    reader.readAsDataURL(file);
  };

  window.clearSelectedPhoto = function() {
    reportSelectedPhotoBase64 = null;
    var previewWrap = document.getElementById('report-photo-preview-wrap');
    var fileInput = document.getElementById('report-photo-input');
    if (previewWrap) previewWrap.style.display = 'none';
    if (fileInput) fileInput.value = '';
  };

  window.refreshReportGPS = function() {
    var display = document.getElementById('report-gps-display');
    if (display) display.textContent = "Detecting current coordinates...";
    window.refreshUserLocation(true);
  };

  window.handleReportSubmit = function(e) {
    e.preventDefault();
    if (!currentUser) return;

    var typeSelect = document.getElementById('report-issue-type');
    var descInput = document.getElementById('report-desc');
    var btn = document.getElementById('btn-report-submit');
    var spinner = document.getElementById('spinner-report');

    var issueType = typeSelect ? typeSelect.value : '';
    var description = descInput ? descInput.value.trim() : '';

    if (!issueType) {
      nativeToast("Please choose an issue category");
      return;
    }
    if (!description) {
      nativeToast("Please enter a brief description");
      return;
    }

    if (btn) btn.disabled = true;
    if (spinner) spinner.style.display = 'inline-block';

    setTimeout(function() {
      var locText = currentCoords ? "Lat " + currentCoords.lat.toFixed(4) + ", Lon " + currentCoords.lon.toFixed(4) : "GPS Attached";
      if (currentArea && currentArea.indexOf("Detecting") === -1) {
        locText += " (" + currentArea + ")";
      }

      var complaint = {
        id: 'CMP-' + Math.floor(100000 + Math.random() * 900000),
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        issueType: issueType,
        description: description,
        photo: reportSelectedPhotoBase64,
        location: locText,
        status: 'Submitted',
        createdAt: Date.now(),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      };

      var userComplaints = getStorage('wc_complaints_' + currentUser.id, []);
      userComplaints.unshift(complaint);
      setStorage('wc_complaints_' + currentUser.id, userComplaints);

      var eco = getStorage('wc_eco_' + currentUser.id, { points: 140, streak: 4 });
      eco.points += 25;
      setStorage('wc_eco_' + currentUser.id, eco);

      if (typeSelect) typeSelect.selectedIndex = 0;
      if (descInput) descInput.value = '';
      window.clearSelectedPhoto();

      if (btn) btn.disabled = false;
      if (spinner) spinner.style.display = 'none';

      nativeToast("Grievance registered! ID: " + complaint.id);
      nativeNotification("Grievance Submitted", "Ticket #" + complaint.id + " registered for " + issueType + ". Sanitation team dispatched.");
      renderReportScreen();
    }, 600);
  };

  function renderReportScreen() {
    var container = document.getElementById('report-history-container');
    if (!container || !currentUser) return;

    var complaints = getStorage('wc_complaints_' + currentUser.id, []);
    if (complaints.length === 0) {
      container.innerHTML = '<div style="font-size:13px; color:var(--text-muted); text-align:center; padding:16px;">No issues reported yet.</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < complaints.length; i++) {
      var c = complaints[i];
      var statusColor = c.status === 'Resolved' ? '#2E7D32' : (c.status === 'In Progress' ? '#1976D2' : '#F57C00');
      var statusBg = c.status === 'Resolved' ? '#E8F5E9' : (c.status === 'In Progress' ? '#E3F2FD' : '#FFF3E0');

      html += '<div class="info-card" style="margin:0;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
          '<span style="font-weight:700; font-size:14px;">#' + c.id + ' • ' + c.issueType + '</span>' +
          '<span style="background:' + statusBg + '; color:' + statusColor + '; padding:3px 8px; border-radius:12px; font-weight:700; font-size:11px;">' + c.status.toUpperCase() + '</span>' +
        '</div>' +
        '<div style="font-size:12.5px; color:var(--text-main); margin-bottom:6px;">' + c.description + '</div>' +
        '<div style="font-size:11px; color:var(--text-muted); display:flex; justify-content:space-between;">' +
          '<span>📍 ' + c.location + '</span>' +
          '<span>' + c.date + '</span>' +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  }

  // --- Map Screen (Leaflet on demand + Overpass + OSRM) ---
  var leafletLoading = false;
  window.initMapScreen = function(forceReload) {
    var fallback = document.getElementById('map-fallback-box');
    var retryBtn = document.getElementById('btn-map-retry');
    var statusMsg = document.getElementById('map-status-msg');

    if (window.L && mapInstance && !forceReload) {
      setTimeout(function() {
        mapInstance.invalidateSize();
        if (isManualLocation && activeServiceArea) {
          if (accuracyCircle) {
            try { mapInstance.removeLayer(accuracyCircle); } catch (err) {}
            accuracyCircle = null;
          }
          updateManualAreaMarkerOnMap(activeServiceArea);
          renderServiceAreaPoints(activeServiceArea);
        } else if (currentCoords) {
          updateUserLocationOnMap(currentCoords.lat, currentCoords.lon, currentCoords.accuracy || 15);
          updateOutsideServiceUI(isOutsideServiceArea);
        }
        window.recenterMap();
      }, 200);
      return;
    }

    if (retryBtn) retryBtn.style.display = 'none';
    if (statusMsg) statusMsg.textContent = "Loading live OpenStreetMap & GPS telemetry...";

    // Load Leaflet CDN only when map screen opens
    if (!window.L) {
      if (leafletLoading) return;
      leafletLoading = true;

      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      var script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = function() {
        leafletLoading = false;
        setupLeafletMap();
      };
      script.onerror = function() {
        leafletLoading = false;
        if (statusMsg) statusMsg.textContent = "Offline or network error loading map. Check connection or tap retry.";
        if (retryBtn) retryBtn.style.display = 'inline-block';
      };
      document.head.appendChild(script);
    } else {
      setupLeafletMap();
    }
  };

  function setupLeafletMap() {
    var container = document.getElementById('leaflet-map-container');
    var fallback = document.getElementById('map-fallback-box');
    if (!container || !window.L) return;

    if (fallback) fallback.style.display = 'none';

    if (mapInstance) {
      try { mapInstance.remove(); } catch(e) {}
      mapInstance = null;
      userMarker = null;
      accuracyCircle = null;
      routePolyline = null;
    }

    var initialLat = currentCoords ? currentCoords.lat : 0;
    var initialLon = currentCoords ? currentCoords.lon : 0;
    var initialZoom = currentCoords ? (isManualLocation ? 14 : 15) : 2;

    mapInstance = L.map('leaflet-map-container', {
      zoomControl: false,
      attributionControl: false
    }).setView([initialLat, initialLon], initialZoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(mapInstance);

    nearbyLayerGroup = L.layerGroup().addTo(mapInstance);

    if (isManualLocation && activeServiceArea) {
      updateManualAreaMarkerOnMap(activeServiceArea);
      renderServiceAreaPoints(activeServiceArea);
      updateLocationBadges(true);
      updateOutsideServiceUI(false);
    } else if (currentCoords) {
      updateUserLocationOnMap(currentCoords.lat, currentCoords.lon, currentCoords.accuracy || 15);
      fetchNearbyDisposalPoints(currentCoords.lat, currentCoords.lon);
      updateLocationBadges(false);
      updateOutsideServiceUI(isOutsideServiceArea);
    } else {
      window.refreshUserLocation(true);
    }
  }

  function updateManualAreaMarkerOnMap(areaObj) {
    if (!mapInstance || !window.L || !areaObj) return;

    var pinIcon = L.divIcon({
      className: 'manual-area-icon',
      html: '<div style="background:#E65100; color:#FFFFFF; border:3px solid #FFFFFF; border-radius:50%; width:20px; height:20px; display:flex; align-items:center; justify-content:center; font-size:11px; box-shadow:0 2px 8px rgba(0,0,0,0.4);">📍</div>',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    if (userMarker) {
      userMarker.setLatLng([areaObj.lat, areaObj.lon]);
      userMarker.setIcon(pinIcon);
    } else {
      userMarker = L.marker([areaObj.lat, areaObj.lon], { icon: pinIcon }).addTo(mapInstance);
    }
    userMarker.bindPopup("<strong>" + areaObj.displayName + "</strong><br>" + areaObj.wardLabel + " [MANUAL]").openPopup();
  }

  function appendServiceAreaPointsToMap(areaObj, refLat, refLon) {
    if (!mapInstance || !nearbyLayerGroup || !window.L || !areaObj) return 0;
    var pts = getPointsForServiceArea(areaObj.key);
    var baseLat = (typeof refLat === 'number') ? refLat : areaObj.lat;
    var baseLon = (typeof refLon === 'number') ? refLon : areaObj.lon;

    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var distKm = calculateDistance(baseLat, baseLon, p.lat, p.lon);
      var customIcon = L.divIcon({
        html: '<div style="background:' + (p.color || '#2E7D32') + '; color:#fff; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">' + (p.icon || '📍') + '</div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      var marker = L.marker([p.lat, p.lon], { icon: customIcon });
      var popupContent = '<div>' +
        '<strong>' + escapeHtml(p.name) + '</strong><br>' +
        'Type: ' + escapeHtml(p.type) + '<br>' +
        'Distance: ' + distKm.toFixed(2) + ' km<br>' +
        '<button onclick="window.drawRouteTo(' + p.lat + ',' + p.lon + ')" style="margin-top:6px; background:#2E7D32; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:12px;">Get Route 🚶</button>' +
      '</div>';
      marker.bindPopup(popupContent);
      nearbyLayerGroup.addLayer(marker);
    }
    return pts.length;
  }

  function renderServiceAreaPoints(areaObj) {
    if (!mapInstance || !nearbyLayerGroup || !window.L || !areaObj) return;
    nearbyLayerGroup.clearLayers();

    var statusElem = document.getElementById('map-nearby-status');
    var count = appendServiceAreaPointsToMap(areaObj, areaObj.lat, areaObj.lon);
    if (statusElem) {
      statusElem.textContent = "Showing " + count + " collection & recycling points in " + areaObj.key;
    }
  }

  function updateUserLocationOnMap(lat, lon, accuracy) {
    if (!mapInstance || !window.L) return;

    mapInstance.setView([lat, lon], 15);

    var blueIcon = L.divIcon({
      className: 'citizen-loc-icon',
      html: '<div style="width:16px; height:16px; background:#1976D2; border:3px solid #FFFFFF; border-radius:50%; box-shadow:0 0 8px rgba(25,118,210,0.8);"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    if (userMarker) {
      userMarker.setLatLng([lat, lon]);
      userMarker.setIcon(blueIcon);
    } else {
      userMarker = L.marker([lat, lon], { icon: blueIcon }).addTo(mapInstance);
    }
    userMarker.bindPopup("<strong>Your Current Location</strong><br>GPS Accuracy: ±" + Math.round(accuracy) + "m");

    if (accuracyCircle) {
      accuracyCircle.setLatLng([lat, lon]);
      accuracyCircle.setRadius(accuracy);
    } else {
      accuracyCircle = L.circle([lat, lon], {
        radius: accuracy,
        color: '#1976D2',
        fillColor: '#64B5F6',
        fillOpacity: 0.15,
        weight: 1
      }).addTo(mapInstance);
    }
  }

  window.recenterMap = function() {
    if (isManualLocation && activeServiceArea && mapInstance) {
      mapInstance.setView([activeServiceArea.lat, activeServiceArea.lon], 14, { animate: true });
      mapInstance.invalidateSize();
      if (userMarker) userMarker.openPopup();
    } else if (mapInstance && currentCoords) {
      mapInstance.setView([currentCoords.lat, currentCoords.lon], 16, { animate: true });
      mapInstance.invalidateSize();
      if (userMarker) userMarker.openPopup();
    } else {
      window.refreshUserLocation(true);
    }
  };

  // Requirement 6: Real Nearby points from Overpass API within 3 km
  function fetchNearbyDisposalPoints(lat, lon) {
    if (!mapInstance || !nearbyLayerGroup || !window.L) return;
    nearbyLayerGroup.clearLayers();

    var statusElem = document.getElementById('map-nearby-status');
    if (statusElem) statusElem.textContent = "Scanning nearby recycling & disposal points within 3 km...";

    var query = '[out:json][timeout:8];(node["amenity"="recycling"](around:3000,' + lat + ',' + lon + ');' +
                'node["amenity"="waste_disposal"](around:3000,' + lat + ',' + lon + ');' +
                'node["amenity"="waste_basket"](around:3000,' + lat + ',' + lon + '););out 25;';

    var url = 'https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(query);
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.timeout = 8000;
    xhr.onload = function() {
      if (xhr.status === 200) {
        try {
          var data = JSON.parse(xhr.responseText);
          var elements = data.elements || [];
          if (elements.length > 0) {
            renderRealMapAmenities(elements, lat, lon);
            var areaPtCount = activeServiceArea ? appendServiceAreaPointsToMap(activeServiceArea, lat, lon) : 0;
            if (statusElem) {
              statusElem.textContent = "Found " + (elements.length + areaPtCount) + " recycling & waste points within 3 km";
            }
            return;
          }
        } catch (e) {}
      }
      // Fallback if Overpass returns 0 points or fails
      if (activeServiceArea) {
        renderServiceAreaPoints(activeServiceArea);
      } else if (!isManualLocation && isOutsideServiceArea) {
        if (statusElem) statusElem.textContent = "Outside service areas — choose a Tamil Nadu area manually to view collection points.";
      } else {
        if (statusElem) statusElem.textContent = "No collection points found nearby (showing active depot points)";
        renderFallbackAdminPoints(lat, lon);
      }
    };
    xhr.onerror = function() {
      if (activeServiceArea) {
        renderServiceAreaPoints(activeServiceArea);
      } else if (!isManualLocation && isOutsideServiceArea) {
        if (statusElem) statusElem.textContent = "Outside service areas — choose a Tamil Nadu area manually to view collection points.";
      } else {
        if (statusElem) statusElem.textContent = "No collection points found nearby (showing active depot points)";
        renderFallbackAdminPoints(lat, lon);
      }
    };
    xhr.ontimeout = function() {
      if (activeServiceArea) {
        renderServiceAreaPoints(activeServiceArea);
      } else if (!isManualLocation && isOutsideServiceArea) {
        if (statusElem) statusElem.textContent = "Outside service areas — choose a Tamil Nadu area manually to view collection points.";
      } else {
        if (statusElem) statusElem.textContent = "No collection points found nearby (showing active depot points)";
        renderFallbackAdminPoints(lat, lon);
      }
    };
    xhr.send();
  }

  function renderRealMapAmenities(elements, userLat, userLon) {
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      var name = (el.tags && (el.tags.name || el.tags.operator || el.tags.description)) ? (el.tags.name || el.tags.operator || el.tags.description) : "Public Disposal Point";
      var amenity = (el.tags && el.tags.amenity) ? el.tags.amenity : "waste_disposal";
      var distKm = calculateDistance(userLat, userLon, el.lat, el.lon);

      var iconHtml = '🗑️';
      var color = '#2E7D32';
      if (amenity === 'recycling') { iconHtml = '♻️'; color = '#F57F17'; }
      else if (amenity === 'waste_basket') { iconHtml = '📦'; color = '#1976D2'; }

      var customIcon = L.divIcon({
        html: '<div style="background:' + color + '; color:#fff; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">' + iconHtml + '</div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      var marker = L.marker([el.lat, el.lon], { icon: customIcon });
      var popupContent = '<div>' +
        '<strong>' + name + '</strong><br>' +
        'Type: ' + amenity.replace('_', ' ') + '<br>' +
        'Distance: ' + distKm.toFixed(2) + ' km<br>' +
        '<button onclick="window.drawRouteTo(' + el.lat + ',' + el.lon + ')" style="margin-top:6px; background:#2E7D32; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:12px;">Get Route 🚶</button>' +
      '</div>';
      marker.bindPopup(popupContent);
      nearbyLayerGroup.addLayer(marker);
    }
  }

  function renderFallbackAdminPoints(userLat, userLon) {
    var offsets = [
      { dLat: 0.003, dLon: 0.002, name: "Ward Collection & Recycling Center", type: "Recycling Hub", color: "#F57F17", icon: "♻️" },
      { dLat: -0.002, dLon: 0.003, name: "Community Segregated Dustbin Depot", type: "Wet & Dry Bins", color: "#2E7D32", icon: "🗑️" },
      { dLat: 0.004, dLon: -0.003, name: "Sanitation Zone Hazardous Drop Box", type: "Hazardous Point", color: "#D32F2F", icon: "⚠️" },
      { dLat: -0.004, dLon: -0.002, name: "E-Waste Monthly Depot Hub", type: "E-Waste Center", color: "#616161", icon: "💻" }
    ];

    for (var i = 0; i < offsets.length; i++) {
      var o = offsets[i];
      var mLat = userLat + o.dLat;
      var mLon = userLon + o.dLon;
      var distKm = calculateDistance(userLat, userLon, mLat, mLon);

      var customIcon = L.divIcon({
        html: '<div style="background:' + o.color + '; color:#fff; border-radius:50%; width:28px; height:28px; display:flex; align-items:center; justify-content:center; font-size:14px; box-shadow:0 2px 6px rgba(0,0,0,0.3);">' + o.icon + '</div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      var marker = L.marker([mLat, mLon], { icon: customIcon });
      var popupContent = '<div>' +
        '<strong>' + o.name + '</strong><br>' +
        'Type: ' + o.type + '<br>' +
        'Distance: ' + distKm.toFixed(2) + ' km<br>' +
        '<button onclick="window.drawRouteTo(' + mLat + ',' + mLon + ')" style="margin-top:6px; background:#2E7D32; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:12px;">Get Route 🚶</button>' +
      '</div>';
      marker.bindPopup(popupContent);
      nearbyLayerGroup.addLayer(marker);
    }
  }

  // Draw walking route using OSRM API
  window.drawRouteTo = function(destLat, destLon) {
    if (!mapInstance || !window.L || !currentCoords) return;

    var startLat = currentCoords.lat;
    var startLon = currentCoords.lon;

    nativeToast("Calculating fastest walking route...");

    var url = 'https://router.project-osrm.org/route/v1/walking/' + startLon + ',' + startLat + ';' + destLon + ',' + destLat + '?overview=full&geometries=geojson';
    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.timeout = 7000;
    xhr.onload = function() {
      if (xhr.status === 200) {
        try {
          var data = JSON.parse(xhr.responseText);
          if (data.routes && data.routes.length > 0) {
            var route = data.routes[0];
            var coords = route.geometry.coordinates.map(function(c) { return [c[1], c[0]]; });

            if (routePolyline) {
              mapInstance.removeLayer(routePolyline);
            }

            routePolyline = L.polyline(coords, {
              color: '#1B5E20',
              weight: 5,
              opacity: 0.85,
              dashArray: '8, 8'
            }).addTo(mapInstance);

            mapInstance.fitBounds(routePolyline.getBounds(), { padding: [50, 50] });

            var distMeters = Math.round(route.distance);
            var durationMins = Math.round(route.duration / 60);
            nativeToast("Route: " + distMeters + "m (" + durationMins + " mins walking)");
            return;
          }
        } catch (e) {}
      }
      fallbackRouteLine(startLat, startLon, destLat, destLon);
    };
    xhr.onerror = function() { fallbackRouteLine(startLat, startLon, destLat, destLon); };
    xhr.ontimeout = function() { fallbackRouteLine(startLat, startLon, destLat, destLon); };
    xhr.send();
  };

  function fallbackRouteLine(sLat, sLon, dLat, dLon) {
    if (routePolyline) mapInstance.removeLayer(routePolyline);
    routePolyline = L.polyline([[sLat, sLon], [dLat, dLon]], { color: '#1B5E20', weight: 4 }).addTo(mapInstance);
    var dist = calculateDistance(sLat, sLon, dLat, dLon);
    nativeToast("Direct distance: " + dist.toFixed(2) + " km");
  }

  window.refreshNearbyAmenities = function() {
    if (isManualLocation && activeServiceArea) {
      nativeToast("Refreshing collection points for " + activeServiceArea.key + "...");
      renderServiceAreaPoints(activeServiceArea);
    } else if (currentCoords) {
      nativeToast("Refreshing disposal points...");
      fetchNearbyDisposalPoints(currentCoords.lat, currentCoords.lon);
    } else {
      window.refreshUserLocation(true);
    }
  };

  // --- Profile Screen (Screen 13) ---
  function renderProfileScreen() {
    if (!currentUser) return;

    var nameElem = document.getElementById('profile-name');
    var emailElem = document.getElementById('profile-email');
    var wardElem = document.getElementById('profile-ward');
    var avatarElem = document.getElementById('profile-avatar');

    if (nameElem) nameElem.textContent = currentUser.name;
    if (emailElem) emailElem.textContent = currentUser.email + " • " + currentUser.phone;
    if (wardElem) wardElem.textContent = currentUser.area || currentArea;
    if (avatarElem) avatarElem.textContent = currentUser.name.charAt(0).toUpperCase();

    var darkCheck = document.getElementById('profile-dark-mode');
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (darkCheck) darkCheck.checked = isDark;

    updateLanguageButtons();
  }

  window.openEditProfileModal = function() {
    if (!currentUser) return;
    var modal = document.getElementById('modal-edit-profile');
    var nameInput = document.getElementById('edit-name');
    var phoneInput = document.getElementById('edit-phone');
    var areaInput = document.getElementById('edit-area');

    if (nameInput) nameInput.value = currentUser.name;
    if (phoneInput) phoneInput.value = currentUser.phone;
    if (areaInput) areaInput.value = currentUser.area || currentArea;

    if (modal) modal.classList.add('show');
  };

  window.closeEditProfileModal = function() {
    var modal = document.getElementById('modal-edit-profile');
    if (modal) modal.classList.remove('show');
  };

  window.handleEditProfileSubmit = function(e) {
    e.preventDefault();
    if (!currentUser) return;

    var nameInput = document.getElementById('edit-name');
    var phoneInput = document.getElementById('edit-phone');
    var areaInput = document.getElementById('edit-area');

    currentUser.name = nameInput ? nameInput.value.trim() : currentUser.name;
    currentUser.phone = phoneInput ? phoneInput.value.trim() : currentUser.phone;
    currentUser.area = areaInput ? areaInput.value.trim() : currentUser.area;
    currentArea = currentUser.area;

    var users = getStorage('wc_users', []);
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === currentUser.id) {
        users[i] = currentUser;
        break;
      }
    }
    setStorage('wc_users', users);

    window.closeEditProfileModal();
    nativeToast("Profile updated successfully!");
    renderProfileScreen();
    updateNextCollectionForArea(currentArea);
  };

  window.openChangePasswordModal = function() {
    var modal = document.getElementById('modal-change-password');
    var cur = document.getElementById('chg-curr-pwd');
    var nw = document.getElementById('chg-new-pwd');
    var errC = document.getElementById('err-chg-curr');
    var errN = document.getElementById('err-chg-new');

    if (cur) cur.value = '';
    if (nw) nw.value = '';
    if (errC) errC.classList.remove('show');
    if (errN) errN.classList.remove('show');

    if (modal) modal.classList.add('show');
  };

  window.closeChangePasswordModal = function() {
    var modal = document.getElementById('modal-change-password');
    if (modal) modal.classList.remove('show');
  };

  window.handleChangePasswordSubmit = function(e) {
    e.preventDefault();
    if (!currentUser) return;

    var curInput = document.getElementById('chg-curr-pwd');
    var nwInput = document.getElementById('chg-new-pwd');
    var errC = document.getElementById('err-chg-curr');
    var errN = document.getElementById('err-chg-new');

    if (errC) errC.classList.remove('show');
    if (errN) errN.classList.remove('show');

    var cur = curInput ? curInput.value : '';
    var nw = nwInput ? nwInput.value : '';

    if (hashPassword(cur) !== currentUser.passwordHash) {
      if (errC) { errC.textContent = "Current password is incorrect"; errC.classList.add('show'); }
      return;
    }

    var hasLetter = /[A-Za-z]/.test(nw);
    var hasNumber = /[0-9]/.test(nw);
    if (!nw || nw.length < 8 || !hasLetter || !hasNumber) {
      if (errN) { errN.textContent = "New password must be at least 8 chars with letter & number"; errN.classList.add('show'); }
      return;
    }

    currentUser.passwordHash = hashPassword(nw);
    var users = getStorage('wc_users', []);
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === currentUser.id) {
        users[i].passwordHash = currentUser.passwordHash;
        break;
      }
    }
    setStorage('wc_users', users);

    window.closeChangePasswordModal();
    nativeToast("Password changed successfully!");
  };

  // --- Delete Account Flow ---
  window.openDeleteAccountModal = function() {
    var modal = document.getElementById('modal-delete-account');
    if (modal) modal.classList.add('show');
  };

  window.closeDeleteAccountModal = function() {
    var modal = document.getElementById('modal-delete-account');
    if (modal) modal.classList.remove('show');
  };

  window.executeDeleteAccount = function() {
    window.closeDeleteAccountModal();
    if (currentUser && currentUser.id) {
      var uid = currentUser.id;
      var users = getStorage('wc_users', []);
      users = users.filter(function(u) { return u.id !== uid; });
      setStorage('wc_users', users);

      try {
        localStorage.removeItem('wc_notifs_' + uid);
        localStorage.removeItem('wc_eco_' + uid);
        localStorage.removeItem('wc_complaints_' + uid);
        localStorage.removeItem('wc_reminders_' + uid);
      } catch (e) {}
    }

    currentUser = null;
    try {
      localStorage.removeItem('wc_session');
    } catch (e) {}
    screenHistory = [];
    nativeToast(currentLang === 'ta' ? "கணக்கு மற்றும் தரவு நீக்கப்பட்டது" : "Account and device data deleted");
    window.navigateTo('screen-login', false);
  };

  // --- Logout Flow ---
  window.executeLogout = function() {
    currentUser = null;
    localStorage.removeItem('wc_session');
    screenHistory = [];
    nativeToast("Logged out successfully");
    window.navigateTo('screen-login', false);
  };

  // --- More & Helplines Screen (Screen 14) ---
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resolveActiveHelplineAreaKey() {
    if (!isManualLocation && isOutsideServiceArea) {
      return null;
    }
    if (activeServiceArea && activeServiceArea.key) {
      return activeServiceArea.key;
    }
    if (currentArea && currentArea.indexOf('Detecting') === -1) {
      var matched = findSupportedAreaByName(currentArea);
      if (matched) return matched.key;
    }
    if (currentUser && currentUser.area) {
      var userMatched = findSupportedAreaByName(currentUser.area);
      if (userMatched) return userMatched.key;
    }
    return null;
  }

  function renderMoreHelplines() {
    var titleEl = document.getElementById('more-helplines-title');
    var listEl = document.getElementById('more-helplines-list');
    if (!titleEl || !listEl) return;

    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    var areaKey = resolveActiveHelplineAreaKey();
    var allHelplines = getStorage('wc_helplines', DEFAULT_HELPLINES);

    var areaHelplines = [];
    if (areaKey) {
      areaHelplines = allHelplines.filter(function(h) {
        return h.area && h.area.toLowerCase() === areaKey.toLowerCase();
      });
    }

    if (areaKey && MUNICIPALITY_TITLES[areaKey]) {
      titleEl.textContent = currentLang === 'ta' ? MUNICIPALITY_TITLES[areaKey].ta : MUNICIPALITY_TITLES[areaKey].en;
    } else {
      titleEl.textContent = dict.sanitation_helplines;
    }

    var html = '';
    if (areaHelplines.length > 0) {
      for (var i = 0; i < areaHelplines.length; i++) {
        var h = areaHelplines[i];
        var displayTitle = (currentLang === 'ta' && h.titleTa) ? h.titleTa : h.title;
        var safeTitle = escapeHtml(displayTitle);
        var safePhone = escapeHtml(h.phone);
        var safeNote = h.isSample ? dict.sample_number_tag : (areaKey || '');

        html += '<div class="info-card helpline-card">' +
          '<div class="helpline-info" onclick="window.openHelplineSheet(\'' + escapeHtml(displayTitle).replace(/&#39;/g, "\\'") + '\', \'' + safePhone.replace(/&#39;/g, "\\'") + '\', \'' + escapeHtml(safeNote).replace(/&#39;/g, "\\'") + '\')">' +
            '<div class="helpline-title">' + safeTitle + '</div>' +
            '<div class="helpline-phone">' + safePhone + '</div>' +
            (h.isSample ? '<div class="sample-number-label">' + escapeHtml(dict.sample_number_tag) + '</div>' : '') +
          '</div>' +
          '<div class="helpline-actions">' +
            '<button type="button" class="btn-primary btn-sm" onclick="window.callEmergencyNumber(\'' + safePhone.replace(/&#39;/g, "\\'") + '\')">' + escapeHtml(dict.hl_call_btn) + '</button>' +
            '<button type="button" class="helpline-more-btn" aria-label="Options" onclick="window.openHelplineSheet(\'' + escapeHtml(displayTitle).replace(/&#39;/g, "\\'") + '\', \'' + safePhone.replace(/&#39;/g, "\\'") + '\', \'' + escapeHtml(safeNote).replace(/&#39;/g, "\\'") + '\')">⋯</button>' +
          '</div>' +
        '</div>';
      }
    } else {
      html += '<div class="helpline-empty-banner">' + escapeHtml(dict.no_helpline_area) + '</div>';
      html += '<div style="font-size:12.5px; font-weight:700; color:var(--text-muted); margin:4px 0 2px;">' + escapeHtml(dict.national_emergency_title) + '</div>';
      for (var j = 0; j < NATIONAL_FALLBACK_HELPLINES.length; j++) {
        var nh = NATIONAL_FALLBACK_HELPLINES[j];
        var nTitle = currentLang === 'ta' ? nh.titleTa : nh.titleEn;
        html += '<div class="info-card helpline-card">' +
          '<div class="helpline-info" onclick="window.openHelplineSheet(\'' + escapeHtml(nTitle) + '\', \'' + nh.phone + '\', \'' + escapeHtml(dict.national_emergency_title) + '\')">' +
            '<div class="helpline-title">' + escapeHtml(nTitle) + '</div>' +
            '<div class="helpline-phone">' + nh.phone + '</div>' +
          '</div>' +
          '<div class="helpline-actions">' +
            '<button type="button" class="btn-primary btn-sm" onclick="window.callEmergencyNumber(\'' + nh.phone + '\')">' + escapeHtml(dict.hl_call_btn) + '</button>' +
            '<button type="button" class="helpline-more-btn" aria-label="Options" onclick="window.openHelplineSheet(\'' + escapeHtml(nTitle) + '\', \'' + nh.phone + '\', \'' + escapeHtml(dict.national_emergency_title) + '\')">⋯</button>' +
          '</div>' +
        '</div>';
      }
    }

    listEl.innerHTML = html;
  }

  function renderMoreFaq() {
    var container = document.getElementById('more-faq-container');
    if (!container) return;

    var html = '';
    for (var i = 0; i < FAQ_ITEMS.length; i++) {
      var item = FAQ_ITEMS[i];
      var q = currentLang === 'ta' ? item.qTa : item.qEn;
      var a = currentLang === 'ta' ? item.aTa : item.aEn;
      html += '<div class="faq-item" id="faq-item-' + i + '">' +
        '<button type="button" class="faq-question" aria-expanded="false" onclick="window.toggleFaqItem(' + i + ')">' +
          '<span>' + escapeHtml(q) + '</span>' +
          '<span class="faq-chevron">▼</span>' +
        '</button>' +
        '<div class="faq-answer">' + escapeHtml(a) + '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  }

  window.toggleFaqItem = function(idx) {
    var item = document.getElementById('faq-item-' + idx);
    if (!item) return;
    var isOpen = item.classList.contains('open');
    var allItems = document.querySelectorAll('#more-faq-container .faq-item');
    for (var i = 0; i < allItems.length; i++) {
      allItems[i].classList.remove('open');
      var btn = allItems[i].querySelector('.faq-question');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
    if (!isOpen) {
      item.classList.add('open');
      var targetBtn = item.querySelector('.faq-question');
      if (targetBtn) targetBtn.setAttribute('aria-expanded', 'true');
    }
  };

  window.refreshRandomTip = function() {
    var tipEl = document.getElementById('more-tip-text');
    if (!tipEl || ECO_TIPS.length === 0) return;

    var idx = Math.floor(Math.random() * ECO_TIPS.length);
    if (ECO_TIPS.length > 1 && idx === lastTipIndex) {
      idx = (idx + 1) % ECO_TIPS.length;
    }
    lastTipIndex = idx;
    tipEl.textContent = currentLang === 'ta' ? ECO_TIPS[idx].ta : ECO_TIPS[idx].en;
  };

  function syncMoreSettingsToggles() {
    var darkToggle = document.getElementById('more-dark-mode');
    if (darkToggle) {
      darkToggle.checked = document.documentElement.getAttribute('data-theme') === 'dark';
    }
    var notifToggle = document.getElementById('more-pref-notifs');
    if (notifToggle) {
      notifToggle.checked = getStorage('wc_pref_notifications', true) !== false;
    }
    var soundToggle = document.getElementById('more-pref-sound');
    if (soundToggle) {
      soundToggle.checked = getStorage('wc_pref_reminder_sound', true) !== false;
    }
    updateLanguageButtons();
  }

  window.toggleAppNotifications = function(enabled) {
    setStorage('wc_pref_notifications', !!enabled);
    nativeToast(enabled
      ? (currentLang === 'ta' ? "அறிவிப்புகள் இயக்கப்பட்டது" : "Notifications enabled")
      : (currentLang === 'ta' ? "அறிவிப்புகள் நிறுத்தப்பட்டது" : "Notifications turned off"));
  };

  window.toggleReminderSound = function(enabled) {
    setStorage('wc_pref_reminder_sound', !!enabled);
    nativeToast(enabled
      ? (currentLang === 'ta' ? "நினைவூட்டல் ஒலி இயக்கப்பட்டது" : "Reminder sound enabled")
      : (currentLang === 'ta' ? "நினைவூட்டல் ஒலி நிறுத்தப்பட்டது" : "Reminder sound muted"));
  };

  window.setFeedbackRating = function(stars) {
    selectedFeedbackRating = stars;
    var btns = document.querySelectorAll('#feedback-stars .star-btn');
    for (var i = 0; i < btns.length; i++) {
      var val = parseInt(btns[i].getAttribute('data-star'), 10);
      if (val <= stars) {
        btns[i].classList.add('active');
      } else {
        btns[i].classList.remove('active');
      }
    }
  };

  window.handleFeedbackSubmit = function(e) {
    e.preventDefault();
    var commentEl = document.getElementById('feedback-comment');
    var thanksEl = document.getElementById('feedback-thankyou');
    var comment = commentEl ? commentEl.value.trim() : '';

    if (selectedFeedbackRating === 0 && !comment) {
      nativeToast(currentLang === 'ta' ? "நட்சத்திர மதிப்பீடு அல்லது கருத்தை உள்ளிடவும்" : "Please select a star rating or write a comment");
      return;
    }

    var list = getStorage('wc_feedbacks', []);
    list.unshift({
      id: 'fb-' + Date.now(),
      userId: currentUser ? currentUser.id : 'guest',
      area: currentArea,
      rating: selectedFeedbackRating || 5,
      comment: comment,
      createdAt: new Date().toISOString()
    });
    setStorage('wc_feedbacks', list);

    if (commentEl) commentEl.value = '';
    window.setFeedbackRating(0);
    if (thanksEl) {
      thanksEl.classList.add('show');
      setTimeout(function() { thanksEl.classList.remove('show'); }, 4500);
    }
    nativeToast(currentLang === 'ta' ? "கருத்து சேமிக்கப்பட்டது!" : "Feedback submitted. Thank you!");
  };

  window.shareApp = function() {
    var shareUrl = (window.location && window.location.protocol === 'https:' && window.location.hostname !== 'appassets.androidplatform.net')
      ? window.location.href.split('#')[0]
      : 'https://waste-collection-schedule.netlify.app/';
    var text = currentLang === 'ta'
      ? "குப்பை சேகரிப்பு அட்டவணை செயலியைப் பாருங்கள் — நேரடி சேகரிப்பு நேரங்கள் & தூய நகரம்: " + shareUrl
      : "Check out Waste Collection Schedule App — track ward pickup times, segregation rules & helplines: " + shareUrl;

    if (navigator.share) {
      navigator.share({
        title: "Waste Collection Schedule App",
        text: text,
        url: shareUrl
      }).catch(function() {});
      return;
    }
    if (window.AndroidBridge && window.AndroidBridge.shareSchedule) {
      window.AndroidBridge.shareSchedule(text);
      return;
    }
    var waUrl = "https://wa.me/?text=" + encodeURIComponent(text);
    window.open(waUrl, '_blank');
  };

  function renderMoreScreen() {
    renderMoreHelplines();
    syncMoreSettingsToggles();
    renderMoreFaq();
    window.refreshRandomTip();
  }

  // --- Helpline Bottom Sheet Actions ---
  window.openHelplineSheet = function(title, phone, note) {
    currentSheetHelpline = { title: title, phone: phone, note: note || '' };
    var overlay = document.getElementById('modal-helpline-sheet');
    var tEl = document.getElementById('sheet-helpline-title');
    var pEl = document.getElementById('sheet-helpline-phone');
    var nEl = document.getElementById('sheet-helpline-note');
    if (tEl) tEl.textContent = title;
    if (pEl) pEl.textContent = phone;
    if (nEl) nEl.textContent = note || '';
    if (overlay) overlay.classList.add('show');
  };

  window.closeHelplineSheet = function() {
    var overlay = document.getElementById('modal-helpline-sheet');
    if (overlay) overlay.classList.remove('show');
  };

  window.helplineSheetCall = function() {
    if (!currentSheetHelpline) return;
    var phone = currentSheetHelpline.phone;
    window.closeHelplineSheet();
    window.callEmergencyNumber(phone);
  };

  window.helplineSheetCopy = function() {
    if (!currentSheetHelpline) return;
    var phone = currentSheetHelpline.phone;
    window.closeHelplineSheet();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(phone).then(function() {
        nativeToast(currentLang === 'ta' ? "எண் நகலெடுக்கப்பட்டது: " + phone : "Copied: " + phone);
      }).catch(function() {
        fallbackCopyText(phone);
      });
    } else {
      fallbackCopyText(phone);
    }
  };

  function fallbackCopyText(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      nativeToast(currentLang === 'ta' ? "எண் நகலெடுக்கப்பட்டது: " + text : "Copied: " + text);
    } catch (e) {
      nativeToast(text);
    }
  }

  window.helplineSheetAddContact = function() {
    if (!currentSheetHelpline) return;
    var item = currentSheetHelpline;
    window.closeHelplineSheet();
    var vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:' + item.title,
      'ORG:Waste Collection Schedule',
      'TEL;TYPE=WORK,VOICE:' + item.phone,
      'END:VCARD'
    ].join('\n');

    try {
      var blob = new Blob([vcard], { type: 'text/vcard' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '.vcf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
      nativeToast(currentLang === 'ta' ? "தொடர்பு அட்டை (.vcf) பதிவிறக்கப்பட்டது" : "Contact card (.vcf) saved");
    } catch (e) {
      fallbackCopyText(item.phone);
    }
  };

  window.helplineSheetShare = function() {
    if (!currentSheetHelpline) return;
    var item = currentSheetHelpline;
    window.closeHelplineSheet();
    var text = item.title + ': ' + item.phone + (item.note ? ' (' + item.note + ')' : '');
    if (navigator.share) {
      navigator.share({ title: item.title, text: text }).catch(function() {});
    } else if (window.AndroidBridge && window.AndroidBridge.shareSchedule) {
      window.AndroidBridge.shareSchedule(text);
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(text), '_blank');
    }
  };

  // --- Separate Admin Auth, First-Time Setup, Session & 6-Card Admin Portal ---
  var ADMIN_SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
  var ADMIN_LOCKOUT_DURATION_MS = 30 * 1000;     // 30 seconds after 5 failed attempts
  var adminActiveSection = 'dashboard';
  var adminComplaintFilter = 'ALL';
  var adminLockoutInterval = null;
  var adminSessionWatchInterval = null;
  var lastAdminActivityTouch = 0;
  var adminForgotVerified = false;

  function getAdminAccount() {
    var acc = getStorage('wc_admin_account', null);
    if (acc && acc.email && acc.passwordHash && acc.securityQuestion && acc.securityAnswerHash) {
      return acc;
    }
    return null;
  }

  function isAdminSessionValid() {
    var acc = getAdminAccount();
    if (!acc) return false;
    var sess = getStorage('adminSession', null);
    if (!sess || !sess.email || !sess.lastActivity) return false;
    if (sess.email.toLowerCase() !== acc.email.toLowerCase()) return false;
    if (Date.now() - sess.lastActivity >= ADMIN_SESSION_TIMEOUT_MS) {
      return false;
    }
    return true;
  }

  function touchAdminSessionActivity() {
    var now = Date.now();
    if (now - lastAdminActivityTouch < 4000) return;
    lastAdminActivityTouch = now;
    var sess = getStorage('adminSession', null);
    if (sess && sess.email) {
      sess.lastActivity = now;
      setStorage('adminSession', sess);
    }
  }

  function startAdminInactivityWatcher() {
    if (adminSessionWatchInterval) return;
    var activityEvents = ['click', 'touchstart', 'keydown', 'input'];
    for (var i = 0; i < activityEvents.length; i++) {
      document.addEventListener(activityEvents[i], function() {
        if (currentScreen === 'screen-admin' && isAdminSessionValid()) {
          touchAdminSessionActivity();
        }
      }, { passive: true });
    }

    adminSessionWatchInterval = setInterval(function() {
      if (currentScreen === 'screen-admin' && !isAdminSessionValid()) {
        localStorage.removeItem('adminSession');
        nativeToast(currentLang === 'ta' ? "30 நிமிட செயலற்ற நிலை காரணமாக நிர்வாக அமர்வு முடிந்தது" : "Admin session expired after 30 minutes of inactivity");
        window.navigateTo('screen-admin-login', false);
      }
    }, 15000);
  }

  function evaluatePasswordStrength(pwd, fillId, textId) {
    var fill = document.getElementById(fillId);
    var text = document.getElementById(textId);
    if (!fill || !text) return;

    var score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Za-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (!pwd || pwd.length === 0) {
      fill.style.width = '0%';
      fill.style.backgroundColor = 'transparent';
      text.textContent = 'Strength';
      text.style.color = 'var(--text-muted)';
    } else if (score <= 2) {
      fill.style.width = '35%';
      fill.style.backgroundColor = '#D32F2F';
      text.textContent = 'Weak';
      text.style.color = '#D32F2F';
    } else if (score === 3) {
      fill.style.width = '70%';
      fill.style.backgroundColor = '#F57C00';
      text.textContent = 'Good';
      text.style.color = '#F57C00';
    } else {
      fill.style.width = '100%';
      fill.style.backgroundColor = '#2E7D32';
      text.textContent = 'Strong';
      text.style.color = '#2E7D32';
    }
  }

  window.checkAdminSetupStrength = function(val) {
    evaluatePasswordStrength(val, 'admin-setup-strength-fill', 'admin-setup-strength-text');
  };

  window.checkAdminChangeStrength = function(val) {
    evaluatePasswordStrength(val, 'admin-chg-strength-fill', 'admin-chg-strength-text');
  };

  window.openAdminEntry = function() {
    if (isAdminSessionValid()) {
      window.navigateTo('screen-admin');
    } else if (!getAdminAccount()) {
      window.navigateTo('screen-admin-setup');
    } else {
      window.navigateTo('screen-admin-login');
    }
  };

  function resetAdminSetupForm() {
    var ids = ['admin-setup-name', 'admin-setup-email', 'admin-setup-password', 'admin-setup-confirm', 'admin-setup-sec-a'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) el.value = '';
    }
    var errIds = ['err-admin-setup-name', 'err-admin-setup-email', 'err-admin-setup-password', 'err-admin-setup-confirm', 'err-admin-setup-sec-a'];
    for (var j = 0; j < errIds.length; j++) {
      var er = document.getElementById(errIds[j]);
      if (er) er.classList.remove('show');
    }
    evaluatePasswordStrength('', 'admin-setup-strength-fill', 'admin-setup-strength-text');
  }

  window.handleAdminSetupSubmit = function(e) {
    e.preventDefault();
    var nameEl = document.getElementById('admin-setup-name');
    var emailEl = document.getElementById('admin-setup-email');
    var pwdEl = document.getElementById('admin-setup-password');
    var confirmEl = document.getElementById('admin-setup-confirm');
    var secQEl = document.getElementById('admin-setup-sec-q');
    var secAEl = document.getElementById('admin-setup-sec-a');

    var errName = document.getElementById('err-admin-setup-name');
    var errEmail = document.getElementById('err-admin-setup-email');
    var errPwd = document.getElementById('err-admin-setup-password');
    var errConfirm = document.getElementById('err-admin-setup-confirm');
    var errSecA = document.getElementById('err-admin-setup-sec-a');

    var errs = [errName, errEmail, errPwd, errConfirm, errSecA];
    for (var i = 0; i < errs.length; i++) {
      if (errs[i]) errs[i].classList.remove('show');
    }

    var name = nameEl ? nameEl.value.trim() : '';
    var email = emailEl ? emailEl.value.trim() : '';
    var pwd = pwdEl ? pwdEl.value : '';
    var confirm = confirmEl ? confirmEl.value : '';
    var secQ = secQEl ? secQEl.value : 'What is your ward or office code?';
    var secA = secAEl ? secAEl.value.trim() : '';

    var valid = true;
    if (!name) {
      if (errName) errName.classList.add('show');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errEmail) {
        errEmail.textContent = "Enter a valid email";
        errEmail.classList.add('show');
      }
      valid = false;
    }
    if (!pwd || pwd.length < 8 || !/[A-Za-z]/.test(pwd) || !/[0-9]/.test(pwd)) {
      if (errPwd) errPwd.classList.add('show');
      valid = false;
    }
    if (pwd !== confirm) {
      if (errConfirm) errConfirm.classList.add('show');
      valid = false;
    }
    if (!secA) {
      if (errSecA) errSecA.classList.add('show');
      valid = false;
    }

    if (!valid) return;

    setStorage('wc_admin_account', {
      name: name,
      email: email,
      passwordHash: hashPassword(pwd),
      securityQuestion: secQ,
      securityAnswerHash: hashPassword(secA.toLowerCase()),
      createdAt: Date.now()
    });
    localStorage.removeItem('wc_admin_lockout');

    resetAdminSetupForm();
    nativeToast(currentLang === 'ta' ? "நிர்வாக கணக்கு உருவாக்கப்பட்டது! உள்நுழையவும்." : "Admin account created! Please log in.");
    window.navigateTo('screen-admin-login', false);
  };

  function resetAdminLoginForm() {
    var emailInput = document.getElementById('admin-login-email');
    var pwdInput = document.getElementById('admin-login-password');
    var spinner = document.getElementById('spinner-admin-login');
    var btn = document.getElementById('btn-admin-login-submit');

    if (emailInput) { emailInput.value = ''; emailInput.type = 'email'; }
    if (pwdInput) { pwdInput.value = ''; pwdInput.type = 'password'; }
    if (spinner) spinner.style.display = 'none';
    if (btn) btn.disabled = false;

    var errs = ['err-admin-login-email', 'err-admin-login-password', 'err-admin-login-creds'];
    for (var i = 0; i < errs.length; i++) {
      var el = document.getElementById(errs[i]);
      if (el) el.classList.remove('show');
    }

    refreshAdminLockoutUI();
  }

  function refreshAdminLockoutUI() {
    var banner = document.getElementById('admin-lockout-banner');
    var btn = document.getElementById('btn-admin-login-submit');
    var emailInput = document.getElementById('admin-login-email');
    var pwdInput = document.getElementById('admin-login-password');

    if (adminLockoutInterval) {
      clearInterval(adminLockoutInterval);
      adminLockoutInterval = null;
    }

    var lockState = getStorage('wc_admin_lockout', { attempts: 0, lockUntil: 0 });
    var now = Date.now();

    function applyUnlocked() {
      if (banner) { banner.classList.remove('show'); banner.textContent = ''; }
      if (btn) btn.disabled = false;
      if (emailInput) emailInput.disabled = false;
      if (pwdInput) pwdInput.disabled = false;
    }

    if (!lockState || !lockState.lockUntil || lockState.lockUntil <= now) {
      if (lockState && lockState.lockUntil && lockState.lockUntil <= now) {
        setStorage('wc_admin_lockout', { attempts: 0, lockUntil: 0 });
      }
      applyUnlocked();
      return;
    }

    function updateCountdown() {
      var remainingMs = lockState.lockUntil - Date.now();
      if (remainingMs <= 0) {
        clearInterval(adminLockoutInterval);
        adminLockoutInterval = null;
        setStorage('wc_admin_lockout', { attempts: 0, lockUntil: 0 });
        applyUnlocked();
        return;
      }
      var secs = Math.ceil(remainingMs / 1000);
      if (banner) {
        banner.textContent = currentLang === 'ta'
          ? ("5 தவறான முயற்சிகள்: " + secs + " வினாடிகளுக்கு பூட்டப்பட்டது.")
          : ("Too many failed attempts. Try again in " + secs + "s.");
        banner.classList.add('show');
      }
      if (btn) btn.disabled = true;
      if (emailInput) emailInput.disabled = true;
      if (pwdInput) pwdInput.disabled = true;
    }

    updateCountdown();
    adminLockoutInterval = setInterval(updateCountdown, 500);
  }

  window.handleAdminLoginSubmit = function(e) {
    e.preventDefault();

    var lockState = getStorage('wc_admin_lockout', { attempts: 0, lockUntil: 0 });
    if (lockState && lockState.lockUntil && lockState.lockUntil > Date.now()) {
      refreshAdminLockoutUI();
      return;
    }

    var emailInput = document.getElementById('admin-login-email');
    var pwdInput = document.getElementById('admin-login-password');
    var errEmail = document.getElementById('err-admin-login-email');
    var errPwd = document.getElementById('err-admin-login-password');
    var errCreds = document.getElementById('err-admin-login-creds');
    var btn = document.getElementById('btn-admin-login-submit');
    var spinner = document.getElementById('spinner-admin-login');

    if (errEmail) errEmail.classList.remove('show');
    if (errPwd) errPwd.classList.remove('show');
    if (errCreds) errCreds.classList.remove('show');

    var email = emailInput ? emailInput.value.trim() : '';
    var password = pwdInput ? pwdInput.value : '';

    var valid = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errEmail) {
        errEmail.textContent = "Enter a valid email";
        errEmail.classList.add('show');
      }
      valid = false;
    }
    if (!password) {
      if (errPwd) {
        errPwd.textContent = "Password is required";
        errPwd.classList.add('show');
      }
      valid = false;
    }
    if (!valid) return;

    if (btn) btn.disabled = true;
    if (spinner) spinner.style.display = 'inline-block';

    setTimeout(function() {
      var acc = getAdminAccount();
      var pwdHash = hashPassword(password);
      var isValid = acc &&
        email.toLowerCase() === acc.email.toLowerCase() &&
        pwdHash === acc.passwordHash;

      if (spinner) spinner.style.display = 'none';

      if (isValid) {
        localStorage.removeItem('wc_admin_lockout');
        currentUser = null;
        localStorage.removeItem('wc_session');
        setStorage('adminSession', {
          email: acc.email,
          name: acc.name,
          loginAt: Date.now(),
          lastActivity: Date.now()
        });
        if (btn) btn.disabled = false;
        if (emailInput) emailInput.value = '';
        if (pwdInput) pwdInput.value = '';
        nativeToast(currentLang === 'ta' ? "நிர்வாக உள்நுழைவு வெற்றிகரம்" : "Welcome, " + acc.name);
        window.navigateTo('screen-admin', false);
      } else {
        var currentLock = getStorage('wc_admin_lockout', { attempts: 0, lockUntil: 0 });
        if (currentLock.lockUntil && currentLock.lockUntil <= Date.now()) {
          currentLock.attempts = 0;
          currentLock.lockUntil = 0;
        }
        var attempts = (currentLock.attempts || 0) + 1;
        if (attempts >= 5) {
          setStorage('wc_admin_lockout', {
            attempts: attempts,
            lockUntil: Date.now() + ADMIN_LOCKOUT_DURATION_MS
          });
          refreshAdminLockoutUI();
        } else {
          setStorage('wc_admin_lockout', { attempts: attempts, lockUntil: 0 });
          if (btn) btn.disabled = false;
        }
        if (errCreds) {
          errCreds.textContent = "Invalid admin credentials";
          errCreds.classList.add('show');
        }
      }
    }, 350);
  };

  window.openAdminLogoutModal = function() {
    var modal = document.getElementById('modal-admin-logout-confirm');
    if (modal) modal.classList.add('show');
  };

  window.closeAdminLogoutModal = function() {
    var modal = document.getElementById('modal-admin-logout-confirm');
    if (modal) modal.classList.remove('show');
  };

  window.executeAdminLogout = function() {
    window.closeAdminLogoutModal();
    localStorage.removeItem('adminSession');
    adminActiveSection = 'dashboard';
    screenHistory = [];
    nativeToast(currentLang === 'ta' ? "நிர்வாக அமர்விலிருந்து வெளியேறினீர்கள்" : "Logged out of Admin Portal");
    window.navigateTo('screen-login', false);
  };

  window.openAdminChangePwdModal = function() {
    var modal = document.getElementById('modal-admin-change-pwd');
    var ids = ['admin-chg-old', 'admin-chg-new', 'admin-chg-confirm'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) el.value = '';
    }
    var errs = ['err-admin-chg-old', 'err-admin-chg-new', 'err-admin-chg-confirm'];
    for (var j = 0; j < errs.length; j++) {
      var er = document.getElementById(errs[j]);
      if (er) er.classList.remove('show');
    }
    evaluatePasswordStrength('', 'admin-chg-strength-fill', 'admin-chg-strength-text');
    if (modal) modal.classList.add('show');
  };

  window.closeAdminChangePwdModal = function() {
    var modal = document.getElementById('modal-admin-change-pwd');
    if (modal) modal.classList.remove('show');
  };

  window.handleAdminChangePasswordSubmit = function(e) {
    e.preventDefault();
    var acc = getAdminAccount();
    if (!acc) return;

    var oldEl = document.getElementById('admin-chg-old');
    var newEl = document.getElementById('admin-chg-new');
    var confEl = document.getElementById('admin-chg-confirm');
    var errOld = document.getElementById('err-admin-chg-old');
    var errNew = document.getElementById('err-admin-chg-new');
    var errConf = document.getElementById('err-admin-chg-confirm');

    if (errOld) errOld.classList.remove('show');
    if (errNew) errNew.classList.remove('show');
    if (errConf) errConf.classList.remove('show');

    var oldPwd = oldEl ? oldEl.value : '';
    var newPwd = newEl ? newEl.value : '';
    var confPwd = confEl ? confEl.value : '';

    var valid = true;
    if (hashPassword(oldPwd) !== acc.passwordHash) {
      if (errOld) errOld.classList.add('show');
      valid = false;
    }
    if (!newPwd || newPwd.length < 8 || !/[A-Za-z]/.test(newPwd) || !/[0-9]/.test(newPwd)) {
      if (errNew) errNew.classList.add('show');
      valid = false;
    }
    if (newPwd !== confPwd) {
      if (errConf) errConf.classList.add('show');
      valid = false;
    }
    if (!valid) return;

    acc.passwordHash = hashPassword(newPwd);
    setStorage('wc_admin_account', acc);
    touchAdminSessionActivity();
    window.closeAdminChangePwdModal();
    nativeToast(currentLang === 'ta' ? "நிர்வாக கடவுச்சொல் மாற்றப்பட்டது" : "Admin password updated!");
  };

  window.openAdminForgotPwdModal = function() {
    adminForgotVerified = false;
    var modal = document.getElementById('modal-admin-forgot-pwd');
    var emailEl = document.getElementById('admin-forgot-email');
    var step2 = document.getElementById('admin-forgot-step2');
    var ansEl = document.getElementById('admin-forgot-answer');
    var newEl = document.getElementById('admin-forgot-new-pwd');
    var confEl = document.getElementById('admin-forgot-confirm');
    var submitBtn = document.getElementById('btn-admin-forgot-submit');

    if (emailEl) { emailEl.value = ''; emailEl.disabled = false; }
    if (ansEl) ansEl.value = '';
    if (newEl) newEl.value = '';
    if (confEl) confEl.value = '';
    if (step2) step2.style.display = 'none';
    if (submitBtn) submitBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).verify_account || 'Verify';

    var errs = ['err-admin-forgot-email', 'err-admin-forgot-answer', 'err-admin-forgot-new-pwd', 'err-admin-forgot-confirm'];
    for (var i = 0; i < errs.length; i++) {
      var er = document.getElementById(errs[i]);
      if (er) er.classList.remove('show');
    }
    if (modal) modal.classList.add('show');
  };

  window.closeAdminForgotPwdModal = function() {
    var modal = document.getElementById('modal-admin-forgot-pwd');
    if (modal) modal.classList.remove('show');
  };

  window.handleAdminForgotPwdSubmit = function(e) {
    e.preventDefault();
    var acc = getAdminAccount();
    var emailEl = document.getElementById('admin-forgot-email');
    var step2 = document.getElementById('admin-forgot-step2');
    var qEl = document.getElementById('admin-forgot-sec-question');
    var ansEl = document.getElementById('admin-forgot-answer');
    var newEl = document.getElementById('admin-forgot-new-pwd');
    var confEl = document.getElementById('admin-forgot-confirm');
    var submitBtn = document.getElementById('btn-admin-forgot-submit');

    var errEmail = document.getElementById('err-admin-forgot-email');
    var errAns = document.getElementById('err-admin-forgot-answer');
    var errNew = document.getElementById('err-admin-forgot-new-pwd');
    var errConf = document.getElementById('err-admin-forgot-confirm');

    var errs = [errEmail, errAns, errNew, errConf];
    for (var i = 0; i < errs.length; i++) {
      if (errs[i]) errs[i].classList.remove('show');
    }

    if (!adminForgotVerified) {
      var email = emailEl ? emailEl.value.trim() : '';
      if (!acc || !email || email.toLowerCase() !== acc.email.toLowerCase()) {
        if (errEmail) errEmail.classList.add('show');
        return;
      }
      adminForgotVerified = true;
      if (emailEl) emailEl.disabled = true;
      if (qEl) qEl.textContent = acc.securityQuestion;
      if (step2) step2.style.display = 'block';
      if (submitBtn) submitBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).update_password || 'Update Password';
      return;
    }

    var ans = ansEl ? ansEl.value.trim().toLowerCase() : '';
    var newPwd = newEl ? newEl.value : '';
    var confPwd = confEl ? confEl.value : '';
    var valid = true;

    if (!acc || !ans || hashPassword(ans) !== acc.securityAnswerHash) {
      if (errAns) errAns.classList.add('show');
      valid = false;
    }
    if (!newPwd || newPwd.length < 8 || !/[A-Za-z]/.test(newPwd) || !/[0-9]/.test(newPwd)) {
      if (errNew) errNew.classList.add('show');
      valid = false;
    }
    if (newPwd !== confPwd) {
      if (errConf) errConf.classList.add('show');
      valid = false;
    }
    if (!valid) return;

    acc.passwordHash = hashPassword(newPwd);
    setStorage('wc_admin_account', acc);
    localStorage.removeItem('wc_admin_lockout');
    refreshAdminLockoutUI();
    window.closeAdminForgotPwdModal();
    nativeToast(currentLang === 'ta' ? "கடவுச்சொல் மீட்டமைக்கப்பட்டது! உள்நுழையவும்." : "Admin password reset! Please log in.");
  };

  // --- Admin Section Navigation ---
  window.openAdminSection = function(section) {
    if (!isAdminSessionValid()) {
      window.navigateTo('screen-admin-login', false);
      return;
    }
    touchAdminSessionActivity();
    adminActiveSection = section || 'dashboard';

    var dash = document.getElementById('admin-dashboard-view');
    var panels = {
      schedules: document.getElementById('admin-panel-schedules'),
      points: document.getElementById('admin-panel-points'),
      helplines: document.getElementById('admin-panel-helplines'),
      complaints: document.getElementById('admin-panel-complaints'),
      announcements: document.getElementById('admin-panel-announcements')
    };

    if (dash) dash.style.display = (adminActiveSection === 'dashboard') ? 'block' : 'none';
    for (var k in panels) {
      if (panels.hasOwnProperty(k) && panels[k]) {
        if (k === adminActiveSection) {
          panels[k].classList.add('active');
        } else {
          panels[k].classList.remove('active');
        }
      }
    }

    if (adminActiveSection === 'dashboard') {
      renderAdminDashboardStats();
    } else if (adminActiveSection === 'schedules') {
      window.renderAdminSchedulesList();
    } else if (adminActiveSection === 'points') {
      window.renderAdminPointsList();
    } else if (adminActiveSection === 'helplines') {
      window.renderAdminHelplinesList();
    } else if (adminActiveSection === 'complaints') {
      window.renderAdminComplaintsList();
    } else if (adminActiveSection === 'announcements') {
      var dateInput = document.getElementById('admin-ann-date');
      if (dateInput && !dateInput.value) {
        dateInput.value = new Date().toISOString().split('T')[0];
      }
      window.renderAdminAnnouncementsList();
    }
  };

  function renderAdminScreen() {
    var sess = getStorage('adminSession', null);
    var acc = getAdminAccount();
    var nameEl = document.getElementById('admin-header-name');
    if (nameEl) {
      nameEl.textContent = (sess && sess.name) || (acc && acc.name) || 'Sanitation Officer';
    }
    window.openAdminSection(adminActiveSection || 'dashboard');
  }

  function renderAdminDashboardStats() {
    var users = getStorage('wc_users', []);
    var schedules = getStorage('wc_schedules', DEFAULT_SCHEDULES);
    var points = getStorage('wc_collection_points', []);
    var helplines = getStorage('wc_helplines', DEFAULT_HELPLINES);
    var announcements = getStorage('wc_announcements', []);
    var complaints = getAllCitizenComplaints();

    var pendingCount = 0;
    for (var i = 0; i < complaints.length; i++) {
      if (complaints[i].status !== 'Resolved') pendingCount++;
    }

    var todayCount = 0;
    for (var j = 0; j < schedules.length; j++) {
      var s = schedules[j];
      var dStr = String(s.days || '').toLowerCase();
      if (s.status === 'Today' || dStr.indexOf('daily') !== -1) {
        todayCount++;
      }
    }

    var setVal = function(id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    setVal('admin-stat-users', users.length);
    setVal('admin-stat-complaints', complaints.length);
    setVal('admin-stat-pending', pendingCount);
    setVal('admin-stat-today', todayCount);

    setVal('admin-badge-schedules', schedules.length);
    setVal('admin-badge-points', points.length);
    setVal('admin-badge-helplines', helplines.length);
    setVal('admin-badge-complaints', complaints.length);
    setVal('admin-badge-announcements', announcements.length);
  }

  // --- a) Schedule Manager (Add / Edit / Delete per Area) ---
  function formatTime24To12(hhmm) {
    if (!hhmm || hhmm.indexOf(':') === -1) return hhmm || '06:30 AM';
    var parts = hhmm.split(':');
    var h = parseInt(parts[0], 10);
    var m = parts[1];
    var ampm = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12;
    if (h12 === 0) h12 = 12;
    return (h12 < 10 ? '0' : '') + h12 + ':' + m + ' ' + ampm;
  }

  function parseTime12To24(str) {
    if (!str) return '06:30';
    var match = str.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!match) return '06:30';
    var h = parseInt(match[1], 10);
    var m = match[2];
    var ampm = match[3].toUpperCase();
    if (ampm === 'PM' && h < 12) h += 12;
    if (ampm === 'AM' && h === 12) h = 0;
    return (h < 10 ? '0' : '') + h + ':' + m;
  }

  window.handleAdminSaveSchedule = function(e) {
    e.preventDefault();
    touchAdminSessionActivity();

    var editId = document.getElementById('admin-sched-edit-id').value;
    var area = document.getElementById('admin-sched-area').value;
    var type = document.getElementById('admin-sched-type').value;
    var days = document.getElementById('admin-sched-days').value.trim();
    var start24 = document.getElementById('admin-sched-start').value || '06:30';
    var end24 = document.getElementById('admin-sched-end').value || '08:30';
    var vehicle = document.getElementById('admin-sched-vehicle').value.trim();

    if (!days || !vehicle) {
      nativeToast("Please fill in collection days and vehicle number");
      return;
    }

    var timeSlot = formatTime24To12(start24) + ' - ' + formatTime24To12(end24);
    var wt = WASTE_TYPES[type] || WASTE_TYPES.WET;
    var isToday = days.toLowerCase().indexOf('daily') !== -1;

    var schedules = getStorage('wc_schedules', DEFAULT_SCHEDULES);
    if (editId) {
      for (var i = 0; i < schedules.length; i++) {
        if (schedules[i].id === editId) {
          schedules[i].area = area;
          schedules[i].wasteType = type;
          schedules[i].title = area + ' ' + wt.name + ' Collection';
          schedules[i].days = days;
          schedules[i].timeSlot = timeSlot;
          schedules[i].startTime = start24;
          schedules[i].endTime = end24;
          schedules[i].vehicle = vehicle;
          schedules[i].status = isToday ? 'Today' : 'Upcoming';
          break;
        }
      }
      nativeToast("Schedule updated");
    } else {
      schedules.unshift({
        id: 'sc-' + Date.now(),
        area: area,
        wasteType: type,
        title: area + ' ' + wt.name + ' Collection',
        days: days,
        timeSlot: timeSlot,
        startTime: start24,
        endTime: end24,
        vehicle: vehicle,
        supervisor: 'Ward Sanitation Officer',
        status: isToday ? 'Today' : 'Upcoming'
      });
      nativeToast("Schedule added for " + area);
    }

    setStorage('wc_schedules', schedules);
    window.cancelEditAdminSchedule();
    window.renderAdminSchedulesList();
    renderAdminDashboardStats();
    updateNextCollectionForArea(currentArea);
  };

  window.editAdminSchedule = function(id) {
    var schedules = getStorage('wc_schedules', DEFAULT_SCHEDULES);
    var s = null;
    for (var i = 0; i < schedules.length; i++) {
      if (schedules[i].id === id) { s = schedules[i]; break; }
    }
    if (!s) return;

    document.getElementById('admin-sched-edit-id').value = s.id;
    document.getElementById('admin-sched-area').value = s.area;
    document.getElementById('admin-sched-type').value = s.wasteType;
    document.getElementById('admin-sched-days').value = s.days;
    document.getElementById('admin-sched-vehicle').value = s.vehicle || '';

    var startVal = s.startTime || '06:30';
    var endVal = s.endTime || '08:30';
    if (!s.startTime && s.timeSlot && s.timeSlot.indexOf('-') !== -1) {
      var parts = s.timeSlot.split('-');
      startVal = parseTime12To24(parts[0]);
      endVal = parseTime12To24(parts[1]);
    }
    document.getElementById('admin-sched-start').value = startVal;
    document.getElementById('admin-sched-end').value = endVal;

    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    var submitBtn = document.getElementById('btn-admin-sched-submit');
    var cancelBtn = document.getElementById('btn-admin-sched-cancel');
    if (submitBtn) submitBtn.textContent = dict.admin_sched_update;
    if (cancelBtn) cancelBtn.style.display = 'inline-block';
  };

  window.cancelEditAdminSchedule = function() {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    var editEl = document.getElementById('admin-sched-edit-id');
    var daysEl = document.getElementById('admin-sched-days');
    var startEl = document.getElementById('admin-sched-start');
    var endEl = document.getElementById('admin-sched-end');
    var vehEl = document.getElementById('admin-sched-vehicle');
    var submitBtn = document.getElementById('btn-admin-sched-submit');
    var cancelBtn = document.getElementById('btn-admin-sched-cancel');

    if (editEl) editEl.value = '';
    if (daysEl) daysEl.value = '';
    if (startEl) startEl.value = '06:30';
    if (endEl) endEl.value = '08:30';
    if (vehEl) vehEl.value = '';
    if (submitBtn) submitBtn.textContent = dict.admin_sched_save;
    if (cancelBtn) cancelBtn.style.display = 'none';
  };

  window.deleteAdminSchedule = function(id) {
    touchAdminSessionActivity();
    var schedules = getStorage('wc_schedules', DEFAULT_SCHEDULES);
    schedules = schedules.filter(function(s) { return s.id !== id; });
    setStorage('wc_schedules', schedules);
    nativeToast("Schedule removed");
    window.renderAdminSchedulesList();
    renderAdminDashboardStats();
    updateNextCollectionForArea(currentArea);
  };

  window.renderAdminSchedulesList = function() {
    var container = document.getElementById('admin-schedules-list');
    var areaEl = document.getElementById('admin-sched-area');
    if (!container || !areaEl) return;

    var selectedArea = areaEl.value;
    var schedules = getStorage('wc_schedules', DEFAULT_SCHEDULES).filter(function(s) {
      return s.area && s.area.toLowerCase() === selectedArea.toLowerCase();
    });

    if (schedules.length === 0) {
      var emptySched = currentLang === 'ta'
        ? escapeHtml(selectedArea) + ' பகுதிக்கு அட்டவணைகள் எதுவும் இல்லை.'
        : 'No schedules saved for ' + escapeHtml(selectedArea) + ' yet.';
      container.innerHTML = '<div class="admin-empty-state">' + emptySched + '</div>';
      return;
    }

    var editLabel = currentLang === 'ta' ? 'திருத்து' : 'Edit';
    var delLabel = currentLang === 'ta' ? 'நீக்கு' : 'Delete';
    var html = '';
    for (var i = 0; i < schedules.length; i++) {
      var s = schedules[i];
      var wt = WASTE_TYPES[s.wasteType] || WASTE_TYPES.WET;
      html += '<div class="info-card" style="margin:0; padding:12px; border-left:4px solid ' + wt.color + ';">' +
        '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">' +
          '<div>' +
            '<div style="font-weight:700; font-size:13.5px; color:' + wt.color + ';">' + wt.icon + ' ' + escapeHtml(s.title) + '</div>' +
            '<div style="font-size:12px; color:var(--text-main); margin-top:2px;">📅 ' + escapeHtml(s.days) + ' • ⏰ ' + escapeHtml(s.timeSlot) + '</div>' +
            '<div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">🚛 ' + escapeHtml(s.vehicle || 'N/A') + '</div>' +
          '</div>' +
          '<div style="display:flex; gap:8px;">' +
            '<button type="button" class="link-btn" onclick="window.editAdminSchedule(\'' + s.id + '\')" style="font-size:12px;">' + editLabel + '</button>' +
            '<button type="button" class="link-btn" onclick="window.deleteAdminSchedule(\'' + s.id + '\')" style="color:#D32F2F; font-size:12px;">' + delLabel + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  };

  // --- b) Collection Points Manager ---
  function getPointVisuals(typeStr) {
    var lower = String(typeStr || '').toLowerCase();
    if (lower.indexOf('recycl') !== -1) return { color: '#F57F17', icon: '♻️' };
    if (lower.indexOf('hazard') !== -1) return { color: '#D32F2F', icon: '⚠️' };
    if (lower.indexOf('e-waste') !== -1 || lower.indexOf('ewaste') !== -1) return { color: '#616161', icon: '💻' };
    if (lower.indexOf('wet') !== -1 && lower.indexOf('compost') !== -1) return { color: '#2E7D32', icon: '🍃' };
    return { color: '#2E7D32', icon: '🗑️' };
  }

  window.useCurrentLocationForAdminPoint = function() {
    touchAdminSessionActivity();
    var latEl = document.getElementById('admin-pt-lat');
    var lonEl = document.getElementById('admin-pt-lon');

    function fillCoords(lat, lon) {
      if (latEl) latEl.value = Number(lat).toFixed(5);
      if (lonEl) lonEl.value = Number(lon).toFixed(5);
      nativeToast("GPS coordinates filled");
    }

    if (currentCoords && !currentCoords.isManual && currentCoords.lat && currentCoords.lon) {
      fillCoords(currentCoords.lat, currentCoords.lon);
      return;
    }

    nativeToast("Detecting current GPS location...");
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(pos) {
        fillCoords(pos.coords.latitude, pos.coords.longitude);
      }, function() {
        var areaSelect = document.getElementById('admin-pt-area');
        var matched = areaSelect ? findSupportedAreaByName(areaSelect.value) : null;
        if (matched) {
          fillCoords(matched.lat, matched.lon);
        } else {
          nativeToast("Unable to detect GPS coordinates");
        }
      }, { enableHighAccuracy: true, timeout: 7000 });
    }
  };

  window.handleAdminSavePoint = function(e) {
    e.preventDefault();
    touchAdminSessionActivity();

    var editId = document.getElementById('admin-pt-edit-id').value;
    var area = document.getElementById('admin-pt-area').value;
    var name = document.getElementById('admin-pt-name').value.trim();
    var type = document.getElementById('admin-pt-type').value;
    var lat = parseFloat(document.getElementById('admin-pt-lat').value);
    var lon = parseFloat(document.getElementById('admin-pt-lon').value);

    if (!name || isNaN(lat) || isNaN(lon)) {
      nativeToast("Enter point name and valid latitude/longitude");
      return;
    }

    var visuals = getPointVisuals(type);
    var points = getStorage('wc_collection_points', []);

    if (editId) {
      for (var i = 0; i < points.length; i++) {
        if (points[i].id === editId) {
          points[i].area = area;
          points[i].name = name;
          points[i].type = type;
          points[i].lat = lat;
          points[i].lon = lon;
          points[i].color = visuals.color;
          points[i].icon = visuals.icon;
          break;
        }
      }
      nativeToast("Collection point updated");
    } else {
      points.unshift({
        id: 'pt-' + Date.now(),
        area: area,
        name: name,
        type: type,
        lat: lat,
        lon: lon,
        color: visuals.color,
        icon: visuals.icon
      });
      nativeToast("Collection point added for " + area);
    }

    setStorage('wc_collection_points', points);
    window.cancelEditAdminPoint();
    window.renderAdminPointsList();
    renderAdminDashboardStats();

    if (mapInstance && activeServiceArea && activeServiceArea.key === area) {
      renderServiceAreaPoints(activeServiceArea);
    }
  };

  window.editAdminPoint = function(id) {
    var points = getStorage('wc_collection_points', []);
    var p = null;
    for (var i = 0; i < points.length; i++) {
      if (points[i].id === id) { p = points[i]; break; }
    }
    if (!p) return;

    document.getElementById('admin-pt-edit-id').value = p.id;
    document.getElementById('admin-pt-area').value = p.area;
    document.getElementById('admin-pt-name').value = p.name;
    document.getElementById('admin-pt-type').value = p.type;
    document.getElementById('admin-pt-lat').value = p.lat;
    document.getElementById('admin-pt-lon').value = p.lon;

    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    var submitBtn = document.getElementById('btn-admin-pt-submit');
    var cancelBtn = document.getElementById('btn-admin-pt-cancel');
    if (submitBtn) submitBtn.textContent = dict.admin_pt_update;
    if (cancelBtn) cancelBtn.style.display = 'inline-block';
  };

  window.cancelEditAdminPoint = function() {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    var editEl = document.getElementById('admin-pt-edit-id');
    var nameEl = document.getElementById('admin-pt-name');
    var latEl = document.getElementById('admin-pt-lat');
    var lonEl = document.getElementById('admin-pt-lon');
    var submitBtn = document.getElementById('btn-admin-pt-submit');
    var cancelBtn = document.getElementById('btn-admin-pt-cancel');

    if (editEl) editEl.value = '';
    if (nameEl) nameEl.value = '';
    if (latEl) latEl.value = '';
    if (lonEl) lonEl.value = '';
    if (submitBtn) submitBtn.textContent = dict.admin_pt_save;
    if (cancelBtn) cancelBtn.style.display = 'none';
  };

  window.deleteAdminPoint = function(id) {
    touchAdminSessionActivity();
    var points = getStorage('wc_collection_points', []);
    points = points.filter(function(p) { return p.id !== id; });
    setStorage('wc_collection_points', points);
    nativeToast(currentLang === 'ta' ? "சேகரிப்பு மையம் நீக்கப்பட்டது" : "Collection point deleted");
    window.renderAdminPointsList();
    renderAdminDashboardStats();
    if (mapInstance && activeServiceArea) {
      renderServiceAreaPoints(activeServiceArea);
    }
  };

  window.renderAdminPointsList = function() {
    var container = document.getElementById('admin-points-list');
    var areaEl = document.getElementById('admin-pt-area');
    if (!container || !areaEl) return;

    var selectedArea = areaEl.value;
    var points = getPointsForServiceArea(selectedArea);

    if (points.length === 0) {
      var emptyPts = currentLang === 'ta'
        ? escapeHtml(selectedArea) + ' பகுதிக்கு சேகரிப்பு மையங்கள் இல்லை.'
        : 'No collection points added for ' + escapeHtml(selectedArea) + ' yet.';
      container.innerHTML = '<div class="admin-empty-state">' + emptyPts + '</div>';
      return;
    }

    var editLabel = currentLang === 'ta' ? 'திருத்து' : 'Edit';
    var delLabel = currentLang === 'ta' ? 'நீக்கு' : 'Delete';
    var html = '';
    for (var i = 0; i < points.length; i++) {
      var p = points[i];
      html += '<div class="info-card" style="margin:0; padding:12px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">' +
          '<div>' +
            '<div style="font-weight:700; font-size:13.5px;">' + (p.icon || '📍') + ' ' + escapeHtml(p.name) + '</div>' +
            '<div style="font-size:12px; color:var(--primary); font-weight:600; margin-top:2px;">' + escapeHtml(p.type) + '</div>' +
            '<div style="font-size:11px; color:var(--text-muted); margin-top:2px; font-family:monospace;">' + Number(p.lat).toFixed(4) + ', ' + Number(p.lon).toFixed(4) + '</div>' +
          '</div>' +
          '<div style="display:flex; gap:8px;">' +
            '<button type="button" class="link-btn" onclick="window.editAdminPoint(\'' + p.id + '\')" style="font-size:12px;">' + editLabel + '</button>' +
            '<button type="button" class="link-btn" onclick="window.deleteAdminPoint(\'' + p.id + '\')" style="color:#D32F2F; font-size:12px;">' + delLabel + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  };

  // --- c) Helpline Editor ---
  window.handleAdminSaveHelpline = function(e) {
    e.preventDefault();
    touchAdminSessionActivity();
    var editId = document.getElementById('admin-hl-edit-id').value;
    var area = document.getElementById('admin-hl-area').value;
    var title = document.getElementById('admin-hl-title').value.trim();
    var phone = document.getElementById('admin-hl-phone').value.trim();
    var isSample = document.getElementById('admin-hl-sample').checked;

    if (!title || !phone) return;

    var helplines = getStorage('wc_helplines', DEFAULT_HELPLINES);
    if (editId) {
      for (var i = 0; i < helplines.length; i++) {
        if (helplines[i].id === editId) {
          helplines[i].area = area;
          helplines[i].title = title;
          helplines[i].titleTa = title;
          helplines[i].phone = phone;
          helplines[i].isSample = isSample;
          break;
        }
      }
      nativeToast("Helpline updated");
    } else {
      helplines.unshift({
        id: 'hl-' + Date.now(),
        area: area,
        title: title,
        titleTa: title,
        phone: phone,
        isSample: isSample
      });
      nativeToast("Helpline added for " + area);
    }

    setStorage('wc_helplines', helplines);
    window.cancelEditAdminHelpline();
    window.renderAdminHelplinesList();
    renderAdminDashboardStats();
  };

  window.editAdminHelpline = function(id) {
    var helplines = getStorage('wc_helplines', DEFAULT_HELPLINES);
    var target = null;
    for (var i = 0; i < helplines.length; i++) {
      if (helplines[i].id === id) { target = helplines[i]; break; }
    }
    if (!target) return;

    document.getElementById('admin-hl-edit-id').value = target.id;
    document.getElementById('admin-hl-area').value = target.area;
    document.getElementById('admin-hl-title').value = target.title;
    document.getElementById('admin-hl-phone').value = target.phone;
    document.getElementById('admin-hl-sample').checked = !!target.isSample;

    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    var submitBtn = document.getElementById('btn-admin-hl-submit');
    var cancelBtn = document.getElementById('btn-admin-hl-cancel');
    if (submitBtn) submitBtn.textContent = dict.admin_hl_update;
    if (cancelBtn) cancelBtn.style.display = 'inline-block';
  };

  window.cancelEditAdminHelpline = function() {
    var idEl = document.getElementById('admin-hl-edit-id');
    var titleEl = document.getElementById('admin-hl-title');
    var phoneEl = document.getElementById('admin-hl-phone');
    var sampleEl = document.getElementById('admin-hl-sample');
    var submitBtn = document.getElementById('btn-admin-hl-submit');
    var cancelBtn = document.getElementById('btn-admin-hl-cancel');
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    if (idEl) idEl.value = '';
    if (titleEl) titleEl.value = '';
    if (phoneEl) phoneEl.value = '';
    if (sampleEl) sampleEl.checked = false;
    if (submitBtn) submitBtn.textContent = dict.admin_hl_save;
    if (cancelBtn) cancelBtn.style.display = 'none';
  };

  window.deleteAdminHelpline = function(id) {
    touchAdminSessionActivity();
    var helplines = getStorage('wc_helplines', DEFAULT_HELPLINES);
    helplines = helplines.filter(function(h) { return h.id !== id; });
    setStorage('wc_helplines', helplines);
    nativeToast("Helpline removed");
    window.renderAdminHelplinesList();
    renderAdminDashboardStats();
  };

  window.renderAdminHelplinesList = function() {
    var container = document.getElementById('admin-helplines-list');
    var areaSelect = document.getElementById('admin-hl-area');
    if (!container || !areaSelect) return;

    var selectedArea = areaSelect.value;
    var helplines = getStorage('wc_helplines', DEFAULT_HELPLINES).filter(function(h) {
      return h.area === selectedArea;
    });

    if (helplines.length === 0) {
      var emptyHl = currentLang === 'ta'
        ? escapeHtml(selectedArea) + ' பகுதிக்கு உதவி எண்கள் இல்லை.'
        : 'No helplines configured for ' + escapeHtml(selectedArea) + '.';
      container.innerHTML = '<div class="admin-empty-state">' + emptyHl + '</div>';
      return;
    }

    var editLabel = currentLang === 'ta' ? 'திருத்து' : 'Edit';
    var delLabel = currentLang === 'ta' ? 'நீக்கு' : 'Delete';
    var sampleBadge = currentLang === 'ta' ? '(மாதிரி)' : '(Sample)';
    var html = '';
    for (var i = 0; i < helplines.length; i++) {
      var h = helplines[i];
      var hlName = (currentLang === 'ta' && h.titleTa) ? h.titleTa : h.title;
      html += '<div class="info-card" style="margin:0; padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px;">' +
        '<div>' +
          '<div style="font-weight:700; font-size:13.5px;">' + escapeHtml(hlName) + '</div>' +
          '<div style="font-size:12px; color:var(--primary); font-weight:600;">' + escapeHtml(h.phone) + (h.isSample ? ' <span style="color:var(--text-muted); font-weight:400;">' + sampleBadge + '</span>' : '') + '</div>' +
        '</div>' +
        '<div style="display:flex; gap:8px;">' +
          '<button type="button" class="link-btn" onclick="window.editAdminHelpline(\'' + h.id + '\')" style="font-size:12px;">' + editLabel + '</button>' +
          '<button type="button" class="link-btn" onclick="window.deleteAdminHelpline(\'' + h.id + '\')" style="color:#D32F2F; font-size:12px;">' + delLabel + '</button>' +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  };

  // --- d) Citizen Complaints Manager ---
  function getAllCitizenComplaints() {
    var users = getStorage('wc_users', []);
    var usersById = {};
    for (var u = 0; u < users.length; u++) {
      usersById[users[u].id] = users[u];
    }

    var all = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && key.indexOf('wc_complaints_') === 0) {
          var uid = key.substring('wc_complaints_'.length);
          var list = getStorage(key, []);
          var userObj = usersById[uid];
          if (Array.isArray(list)) {
            for (var j = 0; j < list.length; j++) {
              var c = list[j];
              all.push({
                id: c.id,
                issueType: c.issueType,
                description: c.description,
                photo: c.photo || null,
                location: c.location || 'GPS Location',
                status: c.status || 'Submitted',
                date: c.date || '',
                createdAt: c.createdAt || 0,
                userName: c.userName || (userObj ? userObj.name : 'Citizen'),
                userEmail: c.userEmail || (userObj ? userObj.email : uid),
                _storageKey: key,
                _userId: uid
              });
            }
          }
        }
      }
    } catch (e) {}

    all.sort(function(a, b) {
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    return all;
  }

  window.setAdminComplaintFilter = function(status, btn) {
    touchAdminSessionActivity();
    adminComplaintFilter = status;
    var chips = document.querySelectorAll('#admin-complaints-filter-bar .chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.remove('active');
    if (btn) btn.classList.add('active');
    window.renderAdminComplaintsList();
  };

  function getLocalizedComplaintStatus(statusStr) {
    if (currentLang === 'ta') {
      if (statusStr === 'In Progress') return 'செயல்பாட்டில்';
      if (statusStr === 'Resolved') return 'தீர்க்கப்பட்டது';
      return 'சமர்ப்பிக்கப்பட்டது';
    }
    return statusStr;
  }

  window.updateAdminComplaintStatus = function(storageKey, complaintId, newStatus) {
    touchAdminSessionActivity();
    var list = getStorage(storageKey, []);
    var updated = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === complaintId) {
        list[i].status = newStatus;
        updated = true;
        break;
      }
    }
    if (updated) {
      setStorage(storageKey, list);
      var statusLabel = getLocalizedComplaintStatus(newStatus);
      nativeToast(currentLang === 'ta' ? ("நிலை மாற்றப்பட்டது: " + statusLabel) : ("Status updated to " + newStatus));
      window.renderAdminComplaintsList();
      renderAdminDashboardStats();
      if (currentUser && storageKey === 'wc_complaints_' + currentUser.id) {
        renderReportScreen();
      }
    }
  };

  window.renderAdminComplaintsList = function() {
    var container = document.getElementById('admin-complaints-list');
    if (!container) return;

    var all = getAllCitizenComplaints();
    if (adminComplaintFilter !== 'ALL') {
      all = all.filter(function(c) { return c.status === adminComplaintFilter; });
    }

    if (all.length === 0) {
      var emptyMsg = currentLang === 'ta' ? 'இன்னும் புகார்கள் இல்லை' : 'No complaints yet';
      container.innerHTML = '<div class="admin-empty-state">' + emptyMsg + '</div>';
      return;
    }

    var statuses = [
      { value: 'Submitted', activeClass: 'active-submitted' },
      { value: 'In Progress', activeClass: 'active-inprogress' },
      { value: 'Resolved', activeClass: 'active-resolved' }
    ];
    var html = '';
    for (var i = 0; i < all.length; i++) {
      var c = all[i];
      var statusColor = c.status === 'Resolved' ? '#2E7D32' : (c.status === 'In Progress' ? '#1976D2' : '#E65100');
      var statusBg = c.status === 'Resolved' ? '#E8F5E9' : (c.status === 'In Progress' ? '#E3F2FD' : '#FFF3E0');

      var buttonsHtml = '';
      for (var s = 0; s < statuses.length; s++) {
        var stObj = statuses[s];
        var isCur = c.status === stObj.value;
        var stLabel = getLocalizedComplaintStatus(stObj.value);
        buttonsHtml += '<button type="button" class="admin-status-btn' + (isCur ? (' ' + stObj.activeClass) : '') + '" ' +
          'onclick="window.updateAdminComplaintStatus(\'' + escapeHtml(c._storageKey) + '\', \'' + escapeHtml(c.id) + '\', \'' + stObj.value + '\')">' +
          escapeHtml(stLabel) + '</button>';
      }

      html += '<div class="info-card" style="margin:0; padding:12px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">' +
          '<span style="font-weight:700; font-size:13.5px;">#' + escapeHtml(c.id) + ' • ' + escapeHtml(c.issueType) + '</span>' +
          '<span style="background:' + statusBg + '; color:' + statusColor + '; padding:3px 8px; border-radius:12px; font-weight:700; font-size:11px;">' + escapeHtml(getLocalizedComplaintStatus(c.status)) + '</span>' +
        '</div>' +
        '<div style="font-size:12.5px; color:var(--text-main); margin-bottom:6px;">' + escapeHtml(c.description) + '</div>' +
        (c.photo ? '<img class="admin-photo-thumb" src="' + c.photo + '" alt="Complaint photo">' : '') +
        '<div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">👤 ' + escapeHtml(c.userName) + ' (' + escapeHtml(c.userEmail) + ')</div>' +
        '<div style="font-size:11px; color:var(--text-muted); display:flex; justify-content:space-between; gap:8px; margin-top:2px;">' +
          '<span>📍 ' + escapeHtml(c.location) + '</span>' +
          '<span>' + escapeHtml(c.date) + '</span>' +
        '</div>' +
        '<div class="admin-status-row">' + buttonsHtml + '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  };

  // --- e) Announcements Manager ---
  window.handleAdminPublishAnnouncement = function(e) {
    e.preventDefault();
    touchAdminSessionActivity();

    var titleEl = document.getElementById('admin-ann-title');
    var msgEl = document.getElementById('admin-ann-message');
    var dateEl = document.getElementById('admin-ann-date');
    var areaEl = document.getElementById('admin-ann-area');

    var title = titleEl ? titleEl.value.trim() : '';
    var message = msgEl ? msgEl.value.trim() : '';
    var date = dateEl ? dateEl.value : new Date().toISOString().split('T')[0];
    var area = areaEl ? areaEl.value : 'All Areas';

    if (!title || !message) {
      nativeToast("Please enter title and message");
      return;
    }

    var ann = {
      id: 'ann-' + Date.now(),
      title: title,
      message: message,
      date: date,
      area: area,
      createdAt: Date.now()
    };

    var list = getStorage('wc_announcements', []);
    list.unshift(ann);
    setStorage('wc_announcements', list);

    // Push immediately to matching citizen notification inboxes
    var users = getStorage('wc_users', []);
    var targetAreaLower = area.toLowerCase();
    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      var uArea = String(u.area || '').toLowerCase();
      var matches = (targetAreaLower === 'all areas') ||
                    (uArea && (uArea.indexOf(targetAreaLower) !== -1 || targetAreaLower.indexOf(uArea) !== -1));
      if (matches) {
        var uNotifs = getStorage('wc_notifs_' + u.id, []);
        uNotifs.unshift({
          id: 'notif-ann-' + ann.id,
          annId: ann.id,
          title: '📢 ' + ann.title,
          body: ann.message + (ann.date ? ' (' + ann.date + ')' : ''),
          time: ann.date || 'Today',
          unread: true
        });
        setStorage('wc_notifs_' + u.id, uNotifs);
      }
    }

    if (titleEl) titleEl.value = '';
    if (msgEl) msgEl.value = '';
    nativeToast("Announcement published!");
    window.renderAdminAnnouncementsList();
    renderAdminDashboardStats();
  };

  window.deleteAdminAnnouncement = function(id) {
    touchAdminSessionActivity();
    var list = getStorage('wc_announcements', []);
    list = list.filter(function(a) { return a.id !== id; });
    setStorage('wc_announcements', list);

    // Strip deleted announcement notification from all citizen notification inboxes
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && key.indexOf('wc_notifs_') === 0) {
          var uNotifs = getStorage(key, []);
          if (Array.isArray(uNotifs)) {
            var filtered = uNotifs.filter(function(n) {
              return n.annId !== id && n.id !== ('notif-ann-' + id);
            });
            if (filtered.length !== uNotifs.length) {
              setStorage(key, filtered);
            }
          }
        }
      }
    } catch (e) {}

    nativeToast(currentLang === 'ta' ? "அறிவிப்பு நீக்கப்பட்டது" : "Announcement deleted");
    window.renderAdminAnnouncementsList();
    renderAdminDashboardStats();
  };

  window.renderAdminAnnouncementsList = function() {
    var container = document.getElementById('admin-announcements-list');
    if (!container) return;

    var list = getStorage('wc_announcements', []);
    if (list.length === 0) {
      var emptyAnn = currentLang === 'ta' ? 'அறிவிப்புகள் எதுவும் வெளியிடப்படவில்லை.' : 'No announcements published yet.';
      container.innerHTML = '<div class="admin-empty-state">' + emptyAnn + '</div>';
      return;
    }

    var delLabel = currentLang === 'ta' ? 'நீக்கு' : 'Delete';
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      html += '<div class="info-card" style="margin:0; padding:12px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">' +
          '<div style="flex:1;">' +
            '<div style="font-weight:700; font-size:13.5px;">📢 ' + escapeHtml(a.title) + '</div>' +
            '<div style="font-size:12.5px; color:var(--text-main); margin-top:3px;">' + escapeHtml(a.message) + '</div>' +
            '<div style="font-size:11px; color:var(--text-muted); margin-top:4px;">📍 ' + escapeHtml(a.area) + ' • 📅 ' + escapeHtml(a.date) + '</div>' +
          '</div>' +
          '<button type="button" class="link-btn" onclick="window.deleteAdminAnnouncement(\'' + a.id + '\')" style="color:#D32F2F; font-size:12px;">' + delLabel + '</button>' +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  };

  // --- Helplines Call ---
  window.callEmergencyNumber = function(phone) {
    var sanitized = String(phone).replace(/[^0-9+]/g, '');
    if (window.AndroidBridge && window.AndroidBridge.callNumber) {
      window.AndroidBridge.callNumber(sanitized);
    } else {
      window.location.href = "tel:" + sanitized;
    }
  };

  // --- Legal Modals ---
  window.openLegalModal = function(type) {
    var modal = document.getElementById('modal-legal');
    var title = document.getElementById('legal-modal-title');
    var body = document.getElementById('legal-modal-body');

    if (type === 'privacy') {
      if (currentLang === 'ta') {
        title.textContent = "தனியுரிமைக் கொள்கை";
        body.innerHTML =
          "<p><strong>1. சேகரிக்கப்படும் தகவல்கள்:</strong> உங்கள் முழு பெயர், மின்னஞ்சல் முகவரி, 10 இலக்க மொபைல் எண், குடியிருப்பு பகுதி/வார்டு, நேரடி GPS இருப்பிடம் (நீங்கள் அனுமதிக்கும்போது), மற்றும் புகார்களுடன் இணைக்கப்படும் விருப்பப் புகைப்படங்கள்.</p>" +
          "<p><strong>2. எதற்காகப் பயன்படுத்தப்படுகிறது:</strong> உங்கள் வார்டுக்கான குப்பை சேகரிப்பு அட்டவணை, சேகரிப்பு நினைவூட்டல்கள், அருகிலுள்ள மறுசுழற்சி மையங்கள் மற்றும் புகார் நடவடிக்கைகளுக்காக மட்டுமே இத்தகவல்கள் பயன்படுத்தப்படுகின்றன. முகவரிகளைக் கண்டறிய OpenStreetMap Nominatim சேவை பயன்படுத்தப்படுகிறது.</p>" +
          "<p><strong>3. எங்கு சேமிக்கப்படுகிறது:</strong> உங்கள் கணக்கு விவரங்கள், நினைவூட்டல்கள், புகார்கள், கருத்துகள் மற்றும் அமைப்புகள் அனைத்தும் உங்கள் சாதனத்தின் உலாவி சேமிப்பகத்தில் (localStorage) மட்டுமே பாதுகாப்பாகச் சேமிக்கப்படுகின்றன.</p>" +
          "<p><strong>4. கணக்கு & தரவை நீக்குவது எப்படி:</strong> சுயவிவரம் (Profile) பக்கத்திற்குச் சென்று <em>\"என் கணக்கை நீக்கு\"</em> பொத்தானை அழுத்துவதன் மூலம் உங்கள் சுயவிவரம் மற்றும் அனைத்துத் தரவையும் எப்போது வேண்டுமானாலும் நிரந்தரமாக நீக்கலாம்.</p>";
      } else {
        title.textContent = "Privacy Policy";
        body.innerHTML =
          "<p><strong>1. Data We Collect:</strong> We collect the details you provide during registration (full name, email address, 10-digit mobile number, and area/ward), your device GPS location (only when permitted to show local schedules and nearby drop-off points), and optional photos you attach when reporting waste issues.</p>" +
          "<p><strong>2. Why We Collect It:</strong> This information is used strictly to display accurate waste collection timings for your ward, deliver local collection reminders, resolve reported civic grievances, and save your preferences (language, dark mode, notification settings). Coordinates are sent to OpenStreetMap Nominatim only to look up your locality name.</p>" +
          "<p><strong>3. Where Data Is Stored:</strong> All profile data, reminders, notifications, eco points, complaints, and feedback are stored locally on your device using browser/WebView <code>localStorage</code>. We do not sell or share your personal data with third-party advertisers.</p>" +
          "<p><strong>4. How to Delete Your Account & Data:</strong> Open the <strong>Profile</strong> tab and tap <strong>Delete my account</strong>. Confirming this action permanently erases your user record, reminders, complaints, notifications, and eco streak from this device.</p>";
      }
    } else if (type === 'terms') {
      if (currentLang === 'ta') {
        title.textContent = "சேவை விதிமுறைகள்";
        body.innerHTML =
          "<p><strong>1. பயன்பாட்டு விதிமுறைகள்:</strong> குப்பை சேகரிப்பு அட்டவணை செயலியைப் பயன்படுத்துவதன் மூலம், பொதுமக்கள் உண்மையான சுகாதாரப் புகார்களை மட்டுமே பதிவு செய்யவும், ஈர/உலர்/மறுசுழற்சி/அபாயகர கழிவுகளைப் பிரித்துக் கொடுக்கவும் ஒப்புக்கொள்கிறார்கள்.</p>" +
          "<p><strong>2. உதவி எண்கள் & அட்டவணை:</strong> உதவி எண்கள் மற்றும் அட்டவணைகள் உள்ளூர் நகராட்சி தரவை அடிப்படையாகக் கொண்டவை; மாதிரி எண்கள் அவ்வாறு தெளிவாகக் குறிக்கப்பட்டுள்ளன.</p>" +
          "<p><strong>3. தரவு & கணக்கு நீக்கம்:</strong> உங்கள் தரவு சாதனத்தில் localStorage இல் சேமிக்கப்படுகிறது. சுயவிவரம் → <em>என் கணக்கை நீக்கு</em> மூலம் எப்போது வேண்டுமானாலும் உங்கள் கணக்கை முழுமையாக நீக்கலாம்.</p>";
      } else {
        title.textContent = "Terms of Service";
        body.innerHTML =
          "<p><strong>1. Citizen Responsibilities:</strong> By using the Waste Collection Schedule App, citizens agree to submit accurate civic grievances, avoid uploading unrelated or abusive media, and follow local source-segregation guidelines (Wet, Dry, Recyclable, Hazardous, and E-Waste).</p>" +
          "<p><strong>2. Schedules & Helplines:</strong> Collection timings and municipal helpline contacts are provided as civic guidance and can be updated by authorized sanitation officers. Entries marked as <em>Sample number</em> are placeholder contacts for demonstration until updated by your local municipality.</p>" +
          "<p><strong>3. Local Storage & Account Deletion:</strong> Account records and preferences stay on your device. You may delete your account and all associated data at any time from <strong>Profile → Delete my account</strong>.</p>";
      }
    } else {
      if (currentLang === 'ta') {
        title.textContent = "குப்பை சேகரிப்பு அட்டவணை செயலி பற்றி";
        body.innerHTML =
          "<p><strong>Waste Collection Schedule App v1.0.0</strong></p>" +
          "<p>தூய்மையான நகரத்திற்காக உருவாக்கப்பட்டது. கழிவு பிரிப்பு, நேரடி GPS இருப்பிடம், வார்டு அட்டவணைகள் மற்றும் நகராட்சி உதவி எண்கள் மூலம் குப்பை மேலாண்மையை எளிதாக்குகிறது.</p>" +
          "<p>OpenStreetMap மற்றும் Overpass API தரவுகள் ODbL உரிமத்தின் கீழ் பயன்படுத்தப்பட்டுள்ளன.</p>";
      } else {
        title.textContent = "About Waste Collection Schedule App";
        body.innerHTML =
          "<p><strong>Waste Collection Schedule App v1.0.0</strong></p>" +
          "<p>Made for a cleaner city. Designed to maximize waste diversion from landfills through source segregation, real-time GPS ward detection, pickup reminders, and citizen grievance reporting.</p>" +
          "<p>OpenStreetMap and Overpass API are integrated under the ODbL license.</p>";
      }
    }
    if (modal) modal.classList.add('show');
  };

  window.closeLegalModal = function() {
    var modal = document.getElementById('modal-legal');
    if (modal) modal.classList.remove('show');
  };

  // --- Language Management ---
  window.setLanguage = function(lang) {
    currentLang = lang;
    setStorage('wc_lang', lang);
    applyLanguageTranslations();
    updateLanguageButtons();
    if (currentScreen === 'screen-more') renderMoreScreen();
    if (currentScreen === 'screen-profile') renderProfileScreen();
    if (currentScreen === 'screen-admin') renderAdminScreen();
    nativeToast(lang === 'ta' ? "மொழி தமிழாக மாற்றப்பட்டது" : "Language set to English");
  };

  function updateLanguageButtons() {
    var pairs = [
      { en: document.getElementById('lang-en-btn'), ta: document.getElementById('lang-ta-btn') },
      { en: document.getElementById('more-lang-en-btn'), ta: document.getElementById('more-lang-ta-btn') }
    ];
    for (var i = 0; i < pairs.length; i++) {
      var enBtn = pairs[i].en;
      var taBtn = pairs[i].ta;
      if (!enBtn || !taBtn) continue;
      if (currentLang === 'ta') {
        taBtn.classList.add('active');
        enBtn.classList.remove('active');
      } else {
        enBtn.classList.add('active');
        taBtn.classList.remove('active');
      }
    }
  }

  function applyLanguageTranslations() {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    var elements = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    }
    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholders.length; j++) {
      var pEl = placeholders[j];
      var pKey = pEl.getAttribute('data-i18n-placeholder');
      if (dict[pKey]) {
        pEl.setAttribute('placeholder', dict[pKey]);
      }
    }
  }

  // --- Dark Mode Management ---
  window.toggleDarkMode = function(enabled) {
    if (enabled) {
      document.documentElement.setAttribute('data-theme', 'dark');
      setStorage('wc_theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      setStorage('wc_theme', 'light');
    }
    var pCheck = document.getElementById('profile-dark-mode');
    var mCheck = document.getElementById('more-dark-mode');
    if (pCheck) pCheck.checked = !!enabled;
    if (mCheck) mCheck.checked = !!enabled;
  };

  // --- Onboarding Flow ---
  window.nextOnboarding = function() {
    onboardingIndex++;
    if (onboardingIndex > 2) {
      window.skipOnboarding();
      return;
    }
    showOnboardingSlide(onboardingIndex);
  };

  window.skipOnboarding = function() {
    setStorage('wc_onboarded', true);
    window.navigateTo('screen-login', false);
  };

  function showOnboardingSlide(idx) {
    var slides = [document.getElementById('slide-1'), document.getElementById('slide-2'), document.getElementById('slide-3')];
    var dots = [document.getElementById('dot-0'), document.getElementById('dot-1'), document.getElementById('dot-2')];
    var nextBtn = document.getElementById('btn-next-onboarding');

    for (var i = 0; i < slides.length; i++) {
      if (slides[i]) slides[i].classList.remove('active');
      if (dots[i]) dots[i].classList.remove('active');
    }
    if (slides[idx]) slides[idx].classList.add('active');
    if (dots[idx]) dots[idx].classList.add('active');

    if (nextBtn) {
      nextBtn.textContent = (idx === 2) ? (currentLang === 'ta' ? "தொடங்குங்கள்" : "Get Started") : (currentLang === 'ta' ? "அடுத்து" : "Next");
    }
  }

  // --- Native Android Bridge Wrappers ---
  function nativeToast(msg) {
    if (window.AndroidBridge && window.AndroidBridge.showToast) {
      window.AndroidBridge.showToast(msg);
    } else if (window.Android && window.Android.showToast) {
      window.Android.showToast(msg);
    } else {
      console.log("[Toast] " + msg);
    }
  }

  function nativeNotification(title, msg) {
    if (getStorage('wc_pref_notifications', true) === false) {
      return;
    }
    if (getStorage('wc_pref_reminder_sound', true) !== false) {
      try {
        if (window.AndroidBridge && window.AndroidBridge.vibrate) {
          window.AndroidBridge.vibrate(120);
        }
      } catch (e) {}
    }
    if (window.AndroidBridge && window.AndroidBridge.showNotification) {
      window.AndroidBridge.showNotification(title, msg);
    } else if (window.Android && window.Android.showNotification) {
      window.Android.showNotification(title, msg);
    } else if (window.Notification && Notification.permission === "granted") {
      new Notification(title, { body: msg });
    } else {
      console.log("[Notification] " + title + " - " + msg);
    }
  }

  // Seed default area helplines & collection points (NO hard-coded admin credentials)
  function ensureHelplinesAndPoints() {
    localStorage.removeItem('wc_admin_credentials');

    var existingHelplines = getStorage('wc_helplines', null);
    if (!existingHelplines || !Array.isArray(existingHelplines)) {
      setStorage('wc_helplines', DEFAULT_HELPLINES);
    }

    var existingPoints = getStorage('wc_collection_points', null);
    if (!existingPoints || !Array.isArray(existingPoints)) {
      var seeded = [];
      for (var i = 0; i < SERVICE_AREAS.length; i++) {
        var area = SERVICE_AREAS[i];
        var pts = area.points || [];
        for (var j = 0; j < pts.length; j++) {
          var p = pts[j];
          seeded.push({
            id: 'pt-' + area.key.toLowerCase() + '-' + j,
            area: area.key,
            name: p.name,
            type: p.type,
            lat: p.lat,
            lon: p.lon,
            color: p.color,
            icon: p.icon
          });
        }
      }
      setStorage('wc_collection_points', seeded);
    }
  }

  // Ensure Tamil Nadu service area schedules are seeded once without resurrecting admin-deleted schedules
  function ensureServiceAreaSchedules() {
    var existing = getStorage('wc_schedules', null);
    if (!existing || !Array.isArray(existing)) {
      setStorage('wc_schedules', DEFAULT_SCHEDULES);
      setStorage('wc_schedules_seeded', true);
      return;
    }
    if (getStorage('wc_schedules_seeded', false)) {
      return;
    }
    var existingIds = {};
    for (var i = 0; i < existing.length; i++) {
      existingIds[existing[i].id] = true;
    }
    var updated = false;
    for (var j = 0; j < DEFAULT_SCHEDULES.length; j++) {
      if (!existingIds[DEFAULT_SCHEDULES[j].id]) {
        existing.push(DEFAULT_SCHEDULES[j]);
        updated = true;
      }
    }
    if (updated) {
      setStorage('wc_schedules', existing);
    }
    setStorage('wc_schedules_seeded', true);
  }

  // --- App Initialization ---
  function initApp() {
    try {
      var savedLang = getStorage('wc_lang', 'en');
      currentLang = savedLang;
      applyLanguageTranslations();

      var savedTheme = getStorage('wc_theme', 'light');
      if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      }

      ensureServiceAreaSchedules();
      ensureHelplinesAndPoints();
      startAdminInactivityWatcher();

      var rawAdminSess = getStorage('adminSession', null);
      var adminValid = isAdminSessionValid();
      var adminExpired = !!rawAdminSess && !adminValid;
      if (adminExpired) {
        localStorage.removeItem('adminSession');
      }

      var session = getStorage('wc_session', null);
      var onboarded = getStorage('wc_onboarded', false);

      if (!adminValid && session && session.userId) {
        var users = getStorage('wc_users', []);
        for (var i = 0; i < users.length; i++) {
          if (users[i].id === session.userId) {
            currentUser = users[i];
            if (currentUser.area) currentArea = currentUser.area;
            break;
          }
        }
      }

      // Remember the last selected manual area in localStorage
      var savedMode = getStorage('wc_location_mode', 'gps');
      var savedManual = getStorage('wc_manual_location', null);
      if (savedMode === 'manual' && savedManual && savedManual.name) {
        applyManualLocation(savedManual.name, true);
      } else {
        window.refreshUserLocation(false);
      }

      setTimeout(function() {
        if (adminValid) {
          window.navigateTo('screen-admin', false);
        } else if (adminExpired) {
          nativeToast(currentLang === 'ta' ? "செயலற்ற நிலை காரணமாக நிர்வாக அமர்வு முடிந்தது" : "Admin session expired due to 30 minutes of inactivity");
          window.navigateTo(getAdminAccount() ? 'screen-admin-login' : 'screen-admin-setup', false);
        } else if (currentUser) {
          window.navigateTo('screen-home', false);
        } else if (!onboarded) {
          window.navigateTo('screen-onboarding', false);
        } else {
          window.navigateTo('screen-login', false);
        }
      }, 2000);

    } catch (e) {
      console.error("Initialization error:", e);
      var box = document.getElementById('global-error-box');
      var msgSpan = document.getElementById('global-error-msg');
      if (box && msgSpan) {
        msgSpan.textContent = "Initialization error: " + e.message;
        box.classList.add('show');
      }
      window.navigateTo('screen-login', false);
    }
  }

  // Register PWA Service Worker strictly on web HTTPS (never inside Android WebView or file://)
  function registerWebServiceWorker() {
    try {
      var isWebHttps = window.location &&
        window.location.protocol === 'https:' &&
        window.location.hostname !== 'appassets.androidplatform.net';
      var isAndroidWebView = (typeof window.Android !== 'undefined') || (typeof window.AndroidBridge !== 'undefined');

      if (isWebHttps && !isAndroidWebView && 'serviceWorker' in navigator) {
        window.addEventListener('load', function() {
          try {
            navigator.serviceWorker.register('./sw.js', { scope: './' })
              .then(function(reg) {
                console.log("EcoWasteJS PWA ServiceWorker registered:", reg.scope);
              })
              .catch(function(err) {
                console.warn("EcoWasteJS PWA ServiceWorker registration skipped:", err);
              });
          } catch (innerErr) {
            console.warn("EcoWasteJS PWA ServiceWorker error:", innerErr);
          }
        });
      }
    } catch (e) {
      // Never break app startup if serviceWorker check fails
    }
  }

  registerWebServiceWorker();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
