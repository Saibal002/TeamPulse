
-- =========================================
-- TeamPulse Demo Seed Data
-- 1 Manager + 20 Employees
-- =========================================

INSERT INTO employees (id, name, email, department, role)
VALUES

-- MANAGER
(
    '00000000-0000-4000-8000-000000000001',
    'Alex Morgan',
    'manager@teampulse.demo',
    'Management',
    'manager'
),

-- ENGINEERING
(
    '00000000-0000-4000-8000-000000000101',
    'John Carter',
    'john@teampulse.demo',
    'Engineering',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000102',
    'Sarah Wilson',
    'sarah@teampulse.demo',
    'Engineering',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000103',
    'Michael Brown',
    'michael@teampulse.demo',
    'Engineering',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000104',
    'Emily Davis',
    'emily@teampulse.demo',
    'Engineering',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000105',
    'Daniel Miller',
    'daniel@teampulse.demo',
    'Engineering',
    'employee'
),

-- DESIGN
(
    '00000000-0000-4000-8000-000000000106',
    'Olivia Taylor',
    'olivia@teampulse.demo',
    'Design',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000107',
    'James Anderson',
    'james@teampulse.demo',
    'Design',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000108',
    'Sophia Thomas',
    'sophia@teampulse.demo',
    'Design',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000109',
    'William Jackson',
    'william@teampulse.demo',
    'Design',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000110',
    'Isabella White',
    'isabella@teampulse.demo',
    'Design',
    'employee'
),

-- MARKETING
(
    '00000000-0000-4000-8000-000000000111',
    'Benjamin Harris',
    'benjamin@teampulse.demo',
    'Marketing',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000112',
    'Mia Martin',
    'mia@teampulse.demo',
    'Marketing',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000113',
    'Lucas Thompson',
    'lucas@teampulse.demo',
    'Marketing',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000114',
    'Charlotte Garcia',
    'charlotte@teampulse.demo',
    'Marketing',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000115',
    'Henry Martinez',
    'henry@teampulse.demo',
    'Marketing',
    'employee'
),

-- OPERATIONS
(
    '00000000-0000-4000-8000-000000000116',
    'Amelia Robinson',
    'amelia@teampulse.demo',
    'Operations',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000117',
    'Alexander Clark',
    'alexander@teampulse.demo',
    'Operations',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000118',
    'Evelyn Lewis',
    'evelyn@teampulse.demo',
    'Operations',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000119',
    'Sebastian Lee',
    'sebastian@teampulse.demo',
    'Operations',
    'employee'
),
(
    '00000000-0000-4000-8000-000000000120',
    'Harper Walker',
    'harper@teampulse.demo',
    'Operations',
    'employee'
)

ON CONFLICT (email)
DO UPDATE SET
    name = EXCLUDED.name,
    department = EXCLUDED.department,
    role = EXCLUDED.role;
