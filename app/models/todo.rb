class Todo < ApplicationRecord
  belongs_to :project, optional: true
  has_and_belongs_to_many :tags

  validates :title, presence: true

  enum :priority, { none: 0, low: 1, medium: 2, high: 3 }, prefix: true

  scope :active, -> { where(archived: false) }
  scope :archived_todos, -> { where(archived: true) }
  scope :ordered, -> { order(:position) }
  scope :inbox, -> { active.where(project_id: nil) }
  scope :due_today, -> { active.where(deadline: Date.current) }
  scope :upcoming, -> { active.where(deadline: Date.tomorrow..7.days.from_now.to_date) }
  scope :overdue, -> { active.where(completed: false).where("deadline < ?", Date.current) }

  before_create :set_position

  private

  def set_position
    self.position = (Todo.maximum(:position) || 0) + 1 if position.zero?
  end
end
