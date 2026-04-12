Rails.application.routes.draw do
  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  root "todos#inbox"

  # Smart views
  get "inbox", to: "todos#inbox"
  get "today", to: "todos#today"
  get "upcoming", to: "todos#upcoming"
  get "overdue", to: "todos#overdue"
  get "archive", to: "todos#archive"

  resources :todos, only: [ :create, :update, :destroy ] do
    collection do
      patch :reorder
    end
    member do
      patch :toggle_complete
      patch :toggle_archive
    end
  end

  resources :projects, except: [ :new, :edit ] do
    collection do
      patch :reorder
    end
  end

  resources :tags, only: [ :show, :destroy ]

  get "up" => "rails/health#show", as: :rails_health_check
end
