class CreateProjects < ActiveRecord::Migration[8.1]
  def change
    create_table :projects do |t|
      t.string :name, null: false
      t.string :color, null: false, default: "#6366f1"
      t.integer :position, null: false, default: 0

      t.timestamps
    end
  end
end
