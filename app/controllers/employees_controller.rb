class EmployeesController < ApplicationController
  def show
    employee = Employee.find(params[:id])
    render json: employee
  end
end
