require 'rails_helper'

RSpec.describe Shift, type: :model do
  it "does not allow overlapping shifts for the same employee" do
    employee = Employee.create(name: "Ali", role: "Vardiya Sorumlusu")

    base_start = Time.new(2025, 11, 7, 9, 0, 0)
    base_end   = Time.new(2025, 11, 7, 13, 0, 0)

    Shift.create!(
      start_time: base_start,
      end_time: base_end,
      employee: employee
    )

    overlapping_shift = Shift.new(
      start_time: base_start + 2.hours,
      end_time: base_end + 2.hours,
      employee: employee
    )

    expect(overlapping_shift.valid?).to be_falsey
  end
end
