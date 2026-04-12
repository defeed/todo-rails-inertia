class Project < ApplicationRecord
  has_many :todos, dependent: :nullify

  validates :name, presence: true
  validates :color, presence: true

  scope :ordered, -> { order(:position) }
  scope :with_active_todos_count, -> {
    left_joins(:todos)
      .where(todos: { archived: [ false, nil ] })
      .group(:id)
      .select("projects.*, COUNT(todos.id) AS active_todos_count")
  }

  before_create :set_position

  private

  def set_position
    self.position = (Project.maximum(:position) || 0) + 1 if position.zero?
  end
end
