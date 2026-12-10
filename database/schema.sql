-- 1. EMPLOYEES TABLE

CREATE TABLE IF NOT EXISTS employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name VARCHAR(100) NOT NULL,

    email VARCHAR(255) NOT NULL UNIQUE,

    department VARCHAR(100) NOT NULL,

    role VARCHAR(20) NOT NULL
        CHECK (role IN ('manager', 'employee')),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- 2. MONTHLY REVIEWS TABLE

CREATE TABLE IF NOT EXISTS monthly_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    employee_id UUID NOT NULL
        REFERENCES employees(id) ON DELETE RESTRICT,

    manager_id UUID NOT NULL
        REFERENCES employees(id) ON DELETE RESTRICT,

    review_month DATE NOT NULL,

    output_quality SMALLINT NOT NULL
        CHECK (output_quality BETWEEN 1 AND 5),

    attendance SMALLINT NOT NULL
        CHECK (attendance BETWEEN 1 AND 5),

    teamwork SMALLINT NOT NULL
        CHECK (teamwork BETWEEN 1 AND 5),

    comment TEXT NOT NULL
        CHECK (char_length(trim(comment)) BETWEEN 5 AND 2000),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_employee_month
        UNIQUE (employee_id, review_month),

    CONSTRAINT review_month_must_be_first_day
        CHECK (
            EXTRACT(DAY FROM review_month) = 1
        ),

    CONSTRAINT employee_cannot_review_self
        CHECK (employee_id <> manager_id)
);


-- 3. INDEXES

CREATE INDEX IF NOT EXISTS idx_reviews_employee
ON monthly_reviews(employee_id);

CREATE INDEX IF NOT EXISTS idx_reviews_manager
ON monthly_reviews(manager_id);

CREATE INDEX IF NOT EXISTS idx_reviews_month
ON monthly_reviews(review_month DESC);


-- 4. ENABLE ROW LEVEL SECURITY

ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE monthly_reviews ENABLE ROW LEVEL SECURITY;


