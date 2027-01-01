# Show the current branch in the interactive prompt.
parse_git_branch() {
    local branch
    branch="$(git branch --show-current 2>/dev/null)"
    if [[ -n "$branch" ]]; then
        printf ' (%s)' "$branch"
    fi
}

export PS1='\[\e[32m\]\u@\h\[\e[m\]:\[\e[34m\]\w\[\e[33m\]$(parse_git_branch)\[\e[m\]\$ '
