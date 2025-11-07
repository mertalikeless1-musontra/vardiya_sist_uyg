class Shift < ApplicationRecord
  belongs_to :employee

  validate :no_overlap_for_employee

  private

  def no_overlap_for_employee
    return unless employee && start_time && end_time

    overlapping_shift = Shift.where(employee_id: employee.id)
      .where.not(id: id)
      .where("start_time < ? AND end_time > ?", end_time, start_time)
      .exists?

    if overlapping_shift
      errors.add(:base, "Bu çalışan için çakışan bir vardiya zaten var.")
    end
  end
end
