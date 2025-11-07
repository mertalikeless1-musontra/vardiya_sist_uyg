require 'rails_helper'

RSpec.describe "Employees", type: :request do
  describe "GET /show" do
    it "returns http success" do
      get "/employees/show"
      expect(response).to have_http_status(:success)
    end
  end

end
