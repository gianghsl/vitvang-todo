# Ignore Patterns

## Files and Directories to Ignore During Development

### Build and Dependencies
- `node_modules/` - Package dependencies
- `.next/` - Next.js build output
- `out/` - Static export output
- `dist/` - Build output
- `*.log` - Log files
- `yarn.lock` - Package manager lock file (when not analyzing dependencies)

### Environment and Configuration
- `.env*` - Environment variables (except .env.example)
- `.DS_Store` - macOS system files
- `Thumbs.db` - Windows thumbnail cache
- `*.swp` - Vim swap files
- `*.swo` - Vim swap files
- `*~` - Backup files

### Testing and Coverage
- `coverage/` - Code coverage reports
- `.nyc_output/` - NYC coverage output
- `jest/` - Jest cache files
- `__tests__/` - Test files (unless explicitly working on tests)

### IDE and Editor Files
- `.vscode/` - VS Code settings (unless customizing workspace)
- `.idea/` - JetBrains IDE files
- `*.sublime-*` - Sublime Text files
- `.editorconfig` - Editor configuration

### Temporary and Cache Files
- `.cache/` - Cache directories
- `tmp/` - Temporary files
- `temp/` - Temporary files
- `*.tmp` - Temporary files

### Generated Files
- `*.d.ts` - Auto-generated TypeScript declaration files
- `*.js.map` - Source map files
- `*.css.map` - CSS source maps
- `component.json.js` - Auto-generated component files

### Documentation Files to Skip
- Change logs unless debugging issues
- Auto-generated API docs
- Package documentation in node_modules

### Git and Version Control
- `.git/` - Git repository files
- `.gitignore` - Git ignore file
- `.gitattributes` - Git attributes file

### Platform Specific
- `desktop.ini` - Windows desktop files
- `$RECYCLE.BIN/` - Windows recycle bin
- `Icon?` - macOS icon files

## When to Override These Ignores

### Dependency Analysis
When analyzing or updating dependencies, examine:
- `package.json`
- `yarn.lock` or `package-lock.json`
- `node_modules/` (for specific package inspection)

### Build Debugging
When troubleshooting build issues:
- `.next/` build artifacts
- Build logs and error files
- Static export files

### Configuration Review
When updating project configuration:
- `.vscode/settings.json` for workspace-specific settings
- Build tool configuration files
- Environment variable templates

### Performance Analysis
When optimizing performance:
- Source map files for debugging
- Coverage reports for code analysis
- Bundle analysis files