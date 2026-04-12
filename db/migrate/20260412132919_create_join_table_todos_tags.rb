class CreateJoinTableTodosTags < ActiveRecord::Migration[8.1]
  def change
    create_join_table :todos, :tags do |t|
      t.index [ :todo_id, :tag_id ], unique: true
      t.index :tag_id
    end
  end
end
