class Tag < ApplicationRecord
  has_and_belongs_to_many :todos

  validates :name, presence: true, uniqueness: { case_sensitive: false }

  scope :ordered, -> { order(:name) }
  scope :with_active_todos_count, -> {
    left_joins(:todos)
      .where(todos: { archived: [ false, nil ] })
      .group(:id)
      .select("tags.*, COUNT(todos.id) AS active_todos_count")
  }
end
