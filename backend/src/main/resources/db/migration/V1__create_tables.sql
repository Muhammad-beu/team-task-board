-- People on the team. The id is a short code such as 'em', used in URLs (?person=em).
CREATE TABLE members (
    id         VARCHAR(16)  PRIMARY KEY,
    full_name  VARCHAR(100) NOT NULL,
    first_name VARCHAR(50)  NOT NULL,
    initials   VARCHAR(4)   NOT NULL,
    role       VARCHAR(100) NOT NULL,
    avatar_bg  VARCHAR(7)   NOT NULL,
    avatar_ink VARCHAR(7)   NOT NULL,
    sort_order INT          NOT NULL DEFAULT 0
);

-- One row per task. status is the board column it sits in.
-- deleted_at is set instead of removing the row, so a delete can be undone.
CREATE TABLE tasks (
    id          BIGSERIAL    PRIMARY KEY,
    title       VARCHAR(200) NOT NULL CHECK (length(trim(title)) > 0),
    description TEXT         NOT NULL DEFAULT '',
    member_id   VARCHAR(16)  NOT NULL REFERENCES members (id),
    status      VARCHAR(20)  NOT NULL CHECK (status IN ('TODO', 'IN_PROGRESS', 'DONE')),
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    deleted_at  TIMESTAMPTZ
);

CREATE INDEX idx_tasks_active ON tasks (status) WHERE deleted_at IS NULL;
