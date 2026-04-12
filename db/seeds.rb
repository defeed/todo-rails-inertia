# Projects
work = Project.create!(name: "Work", color: "#6366f1", position: 1)
personal = Project.create!(name: "Personal", color: "#22c55e", position: 2)
side_project = Project.create!(name: "Side Project", color: "#f59e0b", position: 3)
home = Project.create!(name: "Home", color: "#ec4899", position: 4)

# Tags
tags = {}
%w[urgent bug feature research health finance].each do |name|
  tags[name] = Tag.create!(name: name)
end

# Todos
todos_data = [
  { title: "Review Q2 budget proposal", description: "Compare with last quarter's actuals and flag any deviations > 10%", priority: :high, deadline: Date.current, project: work, tag_names: %w[urgent finance], position: 1 },
  { title: "Fix login page redirect bug", description: "Users are redirected to 404 after OAuth callback when session expires", priority: :high, deadline: Date.yesterday, project: side_project, tag_names: %w[bug urgent], position: 2 },
  { title: "Write unit tests for payment module", priority: :medium, deadline: Date.current + 3, project: side_project, tag_names: %w[feature], position: 3 },
  { title: "Schedule dentist appointment", priority: :low, deadline: Date.current + 2, project: personal, tag_names: %w[health], position: 4 },
  { title: "Buy groceries for the week", description: "Milk, eggs, bread, avocados, chicken", priority: :none, deadline: Date.current, project: home, tag_names: [], position: 5 },
  { title: "Research new CI/CD tools", description: "Compare GitHub Actions vs CircleCI vs BuildKite pricing and features", priority: :medium, deadline: Date.current + 5, project: work, tag_names: %w[research], position: 6 },
  { title: "Update portfolio website", description: "Add the latest two projects and refresh screenshots", priority: :low, deadline: Date.current + 7, project: side_project, tag_names: %w[feature], position: 7 },
  { title: "Plan team offsite agenda", priority: :medium, deadline: Date.current + 1, project: work, tag_names: %w[urgent], position: 8 },
  { title: "Read 'Designing Data-Intensive Applications'", description: "Currently on Chapter 5 - Replication", priority: :low, project: personal, tag_names: %w[research], position: 9 },
  { title: "Organize garage", priority: :none, project: home, tag_names: [], position: 10 },
  { title: "Set up home NAS backup", description: "Look into Synology DS923+ or build a custom FreeNAS box", priority: :medium, deadline: Date.current + 4, project: home, tag_names: %w[research], position: 11 },
  { title: "Review PR #142 from Sarah", priority: :high, deadline: Date.current, project: work, tag_names: %w[urgent], position: 12 },
  { title: "Meditate for 10 minutes", priority: :none, project: personal, tag_names: %w[health], completed: true, position: 13 },
  { title: "Submit expense reports", priority: :medium, deadline: Date.current - 3, project: work, tag_names: %w[finance], archived: true, position: 14 },
  { title: "Cancel old streaming subscription", priority: :low, project: nil, tag_names: %w[finance], position: 15 },
  { title: "Learn TypeScript generics", description: "Work through the handbook examples and build a small utility library", priority: :low, project: nil, tag_names: %w[research], position: 16 },
  { title: "Fix leaky kitchen faucet", priority: :medium, deadline: Date.current + 6, project: home, tag_names: [], position: 17 },
  { title: "Prepare sprint demo slides", description: "Include metrics from the dashboard and a quick Loom recording", priority: :high, deadline: Date.current + 1, project: work, tag_names: %w[urgent], position: 18 },
]

todos_data.each do |attrs|
  tag_names = attrs.delete(:tag_names)
  project = attrs.delete(:project)
  todo = Todo.create!(
    **attrs.reverse_merge(completed: false, archived: false),
    project: project
  )
  tag_names.each { |name| todo.tags << tags[name] }
end

puts "Seeded #{Project.count} projects, #{Tag.count} tags, #{Todo.count} todos"
