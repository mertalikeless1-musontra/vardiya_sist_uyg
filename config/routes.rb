Rails.application.routes.draw do
  resources :employees, only: [:show] do
    resources :shifts, only: [:index]
  end

  resources :shifts, only: [:create, :destroy]

  get "up" => "rails/health#show", as: :rails_health_check
end
