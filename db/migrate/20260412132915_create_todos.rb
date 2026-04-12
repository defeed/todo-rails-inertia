class CreateTodos < ActiveRecord::Migration[8.1]
  def change
    create_table :todos do |t|
      t.string :title, null: false
      t.text :description
      t.boolean :completed, null: false, default: false
      t.integer :priority, null: false, default: 0
      t.date :deadline
      t.integer :position, null: false, default: 0
      t.boolean :archived, null: false, default: false
      t.references :project, null: true, foreign_key: true

      t.timestamps
    end
  end
end
