INSERT INTO members (id, full_name, first_name, initials, role, avatar_bg, avatar_ink, sort_order) VALUES
    ('em', 'Emil Asgarli',          'Emil',     'EA', 'Requirements & docs', '#E8C99A', '#4A3413', 1),
    ('ma', 'Mahammad Shamsaddinov', 'Mahammad', 'MS', 'Frontend & board UI', '#BCCDA8', '#2C3D22', 2),
    ('mu', 'Mubariz Khuluflu',      'Mubariz',  'MK', 'Storage & data',      '#E7B39A', '#5A2A16', 3),
    ('ra', 'Rahman Javziyev',       'Rahman',   'RJ', 'Tests & code review', '#AFC7C2', '#1F3A36', 4);

INSERT INTO tasks (title, description, member_id, status) VALUES
    ('Write the requirements doc',   'Functional requirements and user stories with acceptance criteria for all four features.', 'em', 'DONE'),
    ('Create the shared GitHub repo', 'Protect main. Everyone works in their own branch and opens pull requests.',              'ra', 'DONE'),
    ('Design the database tables',    'Tables: members and tasks. Flyway creates them and loads this sample data.',             'mu', 'IN_PROGRESS'),
    ('Build the three columns',       'To Do, In Progress and Done, each with its own task count.',                             'ma', 'IN_PROGRESS'),
    ('Move tasks between columns',    'Arrow buttons and drag-and-drop. Save the new column to the database.',                  'ma', 'IN_PROGRESS'),
    ('Add / edit task form',          'Title is required. Description and person can be changed later.',                       'em', 'TODO'),
    ('Delete with confirmation',      'Ask before deleting so nobody loses a task by accident.',                                'mu', 'TODO'),
    ('Unit tests for board logic',    'Cover add, edit, delete, move and the column counter.',                                  'ra', 'TODO'),
    ('AI usage report',               'Note the prompts, agents and AI reviews we used, and what we changed after.',            'em', 'TODO');
