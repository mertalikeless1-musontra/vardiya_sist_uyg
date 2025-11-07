class ShiftsController < ApplicationController
  def index
    @employee = Employee.find(params[:employee_id])
    @shifts = @employee.shifts.order(:start_time)
    render json: @shifts
  end

  def create
    shift = Shift.new(shift_params)
    if shift.save
      render json: shift, status: :created
    else
      render json: { errors: shift.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    shift = Shift.find(params[:id])
    shift.destroy
    head :no_content
  end

  private

  def shift_params
    params.require(:shift).permit(:start_time, :end_time, :employee_id)
  end
end
