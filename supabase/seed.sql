-- ================================================================
-- MediCare Connect — EXPANDED SEED DATA (5 Doctors + 5 Patients)
-- Run this in your Supabase SQL Editor (supabase.com → SQL Editor)
-- ================================================================

-- ──────────────────────────────────────────────────────────────
-- STEP 1: Create auth users (bypasses email confirmation)
-- ──────────────────────────────────────────────────────────────

-- Admin
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000001',
  'admin@medicare.com',
  crypt('Admin@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Doctor 1
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000002',
  'dr.sarah@medicare.com',
  crypt('Doctor@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Doctor 2
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000003',
  'dr.james@medicare.com',
  crypt('Doctor@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Doctor 3
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000004',
  'dr.priya@medicare.com',
  crypt('Doctor@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Doctor 4
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000007',
  'dr.marcus@medicare.com',
  crypt('Doctor@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Doctor 5
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000008',
  'dr.elena@medicare.com',
  crypt('Doctor@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Patient 1
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000005',
  'john.doe@gmail.com',
  crypt('Patient@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Patient 2
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000006',
  'jane.smith@gmail.com',
  crypt('Patient@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Patient 3
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000009',
  'michael.brown@gmail.com',
  crypt('Patient@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Patient 4
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000010',
  'emily.wilson@gmail.com',
  crypt('Patient@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- Patient 5
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data)
VALUES (
  'a1000000-0000-0000-0000-000000000011',
  'raj.patel@gmail.com',
  crypt('Patient@1234', gen_salt('bf')),
  now(), now(), now(),
  '{"provider":"email","providers":["email"]}', '{}'
) ON CONFLICT (id) DO NOTHING;

-- ──────────────────────────────────────────────────────────────
-- STEP 2: Create profiles
-- ──────────────────────────────────────────────────────────────

INSERT INTO public.profiles (user_id, email, full_name, phone, created_at, updated_at) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'admin@medicare.com',          'Platform Admin',       '+1-555-000-0001', now(), now()),
  ('a1000000-0000-0000-0000-000000000002', 'dr.sarah@medicare.com',       'Dr. Sarah Mitchell',   '+1-555-100-0002', now(), now()),
  ('a1000000-0000-0000-0000-000000000003', 'dr.james@medicare.com',       'Dr. James Carter',     '+1-555-100-0003', now(), now()),
  ('a1000000-0000-0000-0000-000000000004', 'dr.priya@medicare.com',       'Dr. Priya Sharma',     '+91-98765-43210', now(), now()),
  ('a1000000-0000-0000-0000-000000000007', 'dr.marcus@medicare.com',      'Dr. Marcus Williams',  '+1-555-100-0007', now(), now()),
  ('a1000000-0000-0000-0000-000000000008', 'dr.elena@medicare.com',       'Dr. Elena Petrov',     '+1-555-100-0008', now(), now()),
  ('a1000000-0000-0000-0000-000000000005', 'john.doe@gmail.com',          'John Doe',             '+1-555-200-0001', now(), now()),
  ('a1000000-0000-0000-0000-000000000006', 'jane.smith@gmail.com',        'Jane Smith',           '+1-555-200-0002', now(), now()),
  ('a1000000-0000-0000-0000-000000000009', 'michael.brown@gmail.com',     'Michael Brown',        '+1-555-200-0003', now(), now()),
  ('a1000000-0000-0000-0000-000000000010', 'emily.wilson@gmail.com',      'Emily Wilson',         '+1-555-200-0004', now(), now()),
  ('a1000000-0000-0000-0000-000000000011', 'raj.patel@gmail.com',         'Raj Patel',            '+91-99887-65432', now(), now())
ON CONFLICT (user_id) DO NOTHING;

-- ──────────────────────────────────────────────────────────────
-- STEP 3: Assign roles
-- ──────────────────────────────────────────────────────────────

INSERT INTO public.user_roles (user_id, role) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'admin'),
  ('a1000000-0000-0000-0000-000000000002', 'doctor'),
  ('a1000000-0000-0000-0000-000000000003', 'doctor'),
  ('a1000000-0000-0000-0000-000000000004', 'doctor'),
  ('a1000000-0000-0000-0000-000000000007', 'doctor'),
  ('a1000000-0000-0000-0000-000000000008', 'doctor'),
  ('a1000000-0000-0000-0000-000000000005', 'patient'),
  ('a1000000-0000-0000-0000-000000000006', 'patient'),
  ('a1000000-0000-0000-0000-000000000009', 'patient'),
  ('a1000000-0000-0000-0000-000000000010', 'patient'),
  ('a1000000-0000-0000-0000-000000000011', 'patient')
ON CONFLICT (user_id, role) DO NOTHING;

-- ──────────────────────────────────────────────────────────────
-- STEP 4: Create doctor profiles
-- ──────────────────────────────────────────────────────────────

INSERT INTO public.doctors (id, user_id, specialty, license_number, years_experience, bio, consultation_fee, is_verified, available_days) VALUES
  (
    'b1000000-0000-0000-0000-000000000002',
    'a1000000-0000-0000-0000-000000000002',
    'Cardiology',
    'MD-CA-12345',
    14,
    'Dr. Sarah Mitchell is a board-certified cardiologist with 14 years of experience treating complex heart conditions. She specializes in preventive cardiology and heart failure management.',
    150.00, true,
    ARRAY['Monday','Tuesday','Wednesday','Thursday','Friday']
  ),
  (
    'b1000000-0000-0000-0000-000000000003',
    'a1000000-0000-0000-0000-000000000003',
    'Neurology',
    'MD-NY-67890',
    9,
    'Dr. James Carter is a neurologist specializing in epilepsy, migraines, and neurodegenerative disorders. He combines cutting-edge diagnostics with compassionate patient care.',
    200.00, true,
    ARRAY['Monday','Wednesday','Friday']
  ),
  (
    'b1000000-0000-0000-0000-000000000004',
    'a1000000-0000-0000-0000-000000000004',
    'General Practice',
    'MD-GP-11223',
    6,
    'Dr. Priya Sharma is a family medicine physician focused on holistic patient care. She provides comprehensive health assessments, chronic disease management, and preventive care.',
    80.00, true,
    ARRAY['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  ),
  (
    'b1000000-0000-0000-0000-000000000007',
    'a1000000-0000-0000-0000-000000000007',
    'Orthopedics',
    'MD-OR-44556',
    11,
    'Dr. Marcus Williams is an orthopedic surgeon with expertise in sports medicine, joint replacements, and spine surgery. He has treated professional athletes and everyday patients alike.',
    175.00, true,
    ARRAY['Tuesday','Thursday','Friday']
  ),
  (
    'b1000000-0000-0000-0000-000000000008',
    'a1000000-0000-0000-0000-000000000008',
    'Dermatology',
    'MD-DM-78901',
    8,
    'Dr. Elena Petrov is a dermatologist specializing in medical, surgical, and cosmetic dermatology. She is known for her expertise in skin cancer detection and advanced laser treatments.',
    120.00, true,
    ARRAY['Monday','Tuesday','Thursday','Friday']
  )
ON CONFLICT (id) DO NOTHING;

-- ──────────────────────────────────────────────────────────────
-- STEP 5: Create appointments
-- ──────────────────────────────────────────────────────────────

INSERT INTO public.appointments (patient_id, doctor_id, appointment_date, appointment_time, status, reason) VALUES
  -- John Doe
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000002', CURRENT_DATE + 2,  '10:00', 'confirmed', 'Annual heart checkup and ECG review'),
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000004', CURRENT_DATE + 7,  '14:00', 'scheduled', 'General wellness consultation'),
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000003', CURRENT_DATE - 5,  '09:00', 'completed', 'Headache and migraine evaluation'),
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000002', CURRENT_DATE - 30, '11:30', 'completed', 'Follow-up on blood pressure medication'),
  -- Jane Smith
  ('a1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000004', CURRENT_DATE + 3,  '09:30', 'confirmed', 'Seasonal flu shot and wellness check'),
  ('a1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000008', CURRENT_DATE + 5,  '11:00', 'scheduled', 'Skin rash evaluation and allergy test'),
  ('a1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000003', CURRENT_DATE - 10, '15:00', 'completed', 'Dizziness and vertigo assessment'),
  -- Michael Brown
  ('a1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000007', CURRENT_DATE + 4,  '13:00', 'confirmed', 'Knee pain evaluation after running injury'),
  ('a1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000004', CURRENT_DATE - 8,  '10:30', 'completed', 'Annual physical examination'),
  ('a1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000002', CURRENT_DATE - 20, '14:30', 'completed', 'Chest pain investigation'),
  -- Emily Wilson
  ('a1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000008', CURRENT_DATE + 1,  '10:00', 'confirmed', 'Acne treatment consultation'),
  ('a1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000004', CURRENT_DATE + 9,  '15:30', 'scheduled', 'Routine gynecological checkup'),
  ('a1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000003', CURRENT_DATE - 15, '11:00', 'completed', 'Persistent headaches investigation'),
  -- Raj Patel
  ('a1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000002', CURRENT_DATE + 6,  '09:00', 'scheduled', 'Cardiac stress test follow-up'),
  ('a1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000007', CURRENT_DATE - 3,  '14:00', 'completed', 'Lower back pain assessment'),
  ('a1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000004', CURRENT_DATE - 25, '09:30', 'completed', 'Diabetes management review');

-- ──────────────────────────────────────────────────────────────
-- STEP 6: Create medical records
-- ──────────────────────────────────────────────────────────────

INSERT INTO public.medical_records (patient_id, doctor_id, record_type, title, description, record_date) VALUES
  -- John Doe
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000002', 'diagnosis',    'Hypertension Stage 1',            'Patient presents with mild hypertension. BP: 140/90. Recommended lifestyle changes and low-dose medication.', CURRENT_DATE - 30),
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000002', 'prescription', 'Lisinopril 10mg Daily',           'Prescribed for blood pressure management. Take once daily in the morning. Monitor BP weekly.', CURRENT_DATE - 30),
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000003', 'diagnosis',    'Tension-type Headaches',          'Recurrent tension headaches. MRI normal. Work-related stress attributed. Recommended relaxation techniques.', CURRENT_DATE - 5),
  ('a1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000004', 'lab_result',   'Complete Blood Count (CBC)',       'WBC: 6.8 | RBC: 4.9 | Hemoglobin: 14.2 | Platelets: 210. All values within normal range.', CURRENT_DATE - 15),
  -- Jane Smith
  ('a1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000003', 'diagnosis',    'Benign Positional Vertigo (BPPV)', 'Dix-Hallpike test positive. Prescribed Epley maneuver. Follow-up in 2 weeks.', CURRENT_DATE - 10),
  ('a1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000004', 'prescription', 'Vitamin D3 2000 IU Daily',        'Patient shows Vitamin D deficiency (18 ng/mL). Supplement for 3 months and recheck.', CURRENT_DATE - 10),
  ('a1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000008', 'diagnosis',    'Contact Dermatitis',              'Mild allergic reaction on forearms. Prescribed hydrocortisone cream and antihistamines. Avoid harsh soaps.', CURRENT_DATE - 6),
  -- Michael Brown
  ('a1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000007', 'diagnosis',    'Patellofemoral Pain Syndrome',    'Runner''s knee confirmed via physical exam. Prescribed physiotherapy and knee bracing. Rest for 3 weeks.', CURRENT_DATE - 3),
  ('a1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000002', 'lab_result',   'Lipid Panel',                    'Total Cholesterol: 195 | LDL: 118 | HDL: 52 | Triglycerides: 130. Borderline LDL — dietary changes recommended.', CURRENT_DATE - 20),
  ('a1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000004', 'prescription', 'Metformin 500mg Twice Daily',     'Type 2 Diabetes management. Take with meals. Monthly HbA1c monitoring.', CURRENT_DATE - 8),
  -- Emily Wilson
  ('a1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000008', 'diagnosis',    'Moderate Acne Vulgaris',          'Grade III acne. Prescribed topical retinoid and oral doxycycline 100mg for 3 months.', CURRENT_DATE - 1),
  ('a1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000003', 'diagnosis',    'Migraine without Aura',           'Episodic migraine — 4-6 attacks/month. Prescribed sumatriptan for acute relief and propranolol prophylaxis.', CURRENT_DATE - 15),
  ('a1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000004', 'lab_result',   'Iron Studies Panel',              'Serum Iron: 48 mcg/dL (low). Ferritin: 9 ng/mL. Iron deficiency anemia diagnosed. Iron supplementation started.', CURRENT_DATE - 20),
  -- Raj Patel
  ('a1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000002', 'diagnosis',    'Mild Coronary Artery Disease',    'Stress test shows mild ischemia. Echocardiogram scheduled. Started on aspirin and statin therapy.', CURRENT_DATE - 25),
  ('a1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000007', 'imaging',      'Lumbar MRI — L4/L5 Disc Bulge',  'Mild posterior disc bulge at L4/L5 with no nerve root compression. Conservative management recommended.', CURRENT_DATE - 3),
  ('a1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000004', 'prescription', 'Metformin 1000mg + Glipizide 5mg','HbA1c: 8.2%. Dual therapy for uncontrolled Type 2 Diabetes. Dietary counseling provided.', CURRENT_DATE - 25);

-- ──────────────────────────────────────────────────────────────
-- ✅ DONE! TEST CREDENTIALS
-- ──────────────────────────────────────────────────────────────
-- ADMIN:
--   admin@medicare.com         / Admin@1234
--
-- DOCTORS (all use password: Doctor@1234):
--   dr.sarah@medicare.com      → Dr. Sarah Mitchell  — Cardiology
--   dr.james@medicare.com      → Dr. James Carter    — Neurology
--   dr.priya@medicare.com      → Dr. Priya Sharma    — General Practice
--   dr.marcus@medicare.com     → Dr. Marcus Williams — Orthopedics
--   dr.elena@medicare.com      → Dr. Elena Petrov    — Dermatology
--
-- PATIENTS (all use password: Patient@1234):
--   john.doe@gmail.com         → John Doe
--   jane.smith@gmail.com       → Jane Smith
--   michael.brown@gmail.com    → Michael Brown
--   emily.wilson@gmail.com     → Emily Wilson
--   raj.patel@gmail.com        → Raj Patel
-- ──────────────────────────────────────────────────────────────
