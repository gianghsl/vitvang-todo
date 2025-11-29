import os

files = [
    "fe-next/src/components/ui/alert-dialog.tsx",
    "fe-next/src/components/ui/pagination.tsx",
    "fe-next/src/components/ui/button-group.tsx",
    "fe-next/src/components/ui/input-group.tsx",
    "fe-next/src/components/ui/input-otp.tsx",
    "fe-next/src/components/ui/chart.tsx",
    "fe-next/src/components/ui/field.tsx",
    "fe-next/src/components/ui/sonner.tsx",
    "fe-next/src/components/ui/navigation-menu.tsx",
    "fe-next/src/components/ui/accordion.tsx",
    "fe-next/src/components/ui/calendar.tsx",
    "fe-next/src/components/ui/breadcrumb.tsx",
    "fe-next/src/components/ui/toggle-group.tsx",
    "fe-next/src/components/ui/menubar.tsx",
    "fe-next/src/components/ui/style-toggle.tsx",
    "fe-next/src/components/ui/sidebar.tsx",
    "fe-next/src/components/ui/table.tsx",
    "fe-next/src/components/ui/button.tsx",
    "fe-next/src/components/ui/dropdown-menu.tsx",
    "fe-next/src/components/ui/select.tsx",
    "fe-next/src/components/ui/context-menu.tsx",
    "fe-next/src/components/ui/form.tsx",
    "fe-next/src/components/ui/carousel.tsx",
    "fe-next/src/components/auth/oauth-handler.tsx",
    "fe-next/src/components/layout/header.tsx",
    "fe-next/src/components/todo/weekly-kanban.tsx",
    "fe-next/src/components/todo/todo-list.tsx",
    "fe-next/src/components/todo/kanban-board.tsx",
    "fe-next/src/components/todo/todo-item.tsx",
    "fe-next/src/components/todo/calendar-view.tsx",
    "fe-next/src/components/todo/todo-form.tsx",
    "fe-next/src/contexts/ui-style-context.tsx"
]

for file_path in files:
    abs_path = os.path.abspath(file_path)
    if os.path.exists(abs_path):
        with open(abs_path, 'r') as f:
            content = f.read()
        
        if not content.strip().startswith("'use client'") and not content.strip().startswith('"use client"'):
            with open(abs_path, 'w') as f:
                f.write("'use client';\n\n" + content)
            print(f"Updated {file_path}")
        else:
            print(f"Skipped {file_path} (already has directive)")
    else:
        print(f"File not found: {file_path}")
