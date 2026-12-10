create table if not exists str_program_details (
    id integer primary key autoincrement,
    program_code text not null default 'STR'
    check(program_code = 'STR'),
    scheme_year integer not null
    check(scheme_year >= 2020),
    language text not null
    check(language in ('en', 'ms', 'zh')),
    content_json text not null
    check(json_valid(content_json)),
    sources_json text not null default '[]'
    check(json_valid(sources_json)),
    official_url text not null,
    is_active integer not null default 1
    check(is_active in (0, 1)),
    last_reviewed_at text,
    updated_at text not null default current_timestamp,
    unique(program_code, scheme_year, language)
    );

create index if not exists idx_str_program_details_active
    on str_program_details (
    program_code,
    language,
    is_active,
    scheme_year
    );
