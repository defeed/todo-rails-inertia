# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_04_12_132919) do
  create_table "projects", force: :cascade do |t|
    t.string "color", default: "#6366f1", null: false
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.integer "position", default: 0, null: false
    t.datetime "updated_at", null: false
  end

  create_table "tags", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "name", null: false
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_tags_on_name", unique: true
  end

  create_table "tags_todos", id: false, force: :cascade do |t|
    t.integer "tag_id", null: false
    t.integer "todo_id", null: false
    t.index ["tag_id"], name: "index_tags_todos_on_tag_id"
    t.index ["todo_id", "tag_id"], name: "index_tags_todos_on_todo_id_and_tag_id", unique: true
  end

  create_table "todos", force: :cascade do |t|
    t.boolean "archived", default: false, null: false
    t.boolean "completed", default: false, null: false
    t.datetime "created_at", null: false
    t.date "deadline"
    t.text "description"
    t.integer "position", default: 0, null: false
    t.integer "priority", default: 0, null: false
    t.integer "project_id"
    t.string "title", null: false
    t.datetime "updated_at", null: false
    t.index ["project_id"], name: "index_todos_on_project_id"
  end

  add_foreign_key "todos", "projects"
end
