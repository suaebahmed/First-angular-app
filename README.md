# My Angular App

ng new my-angular-app

### generate a new component
ng g c components/header

# Note:
1. styles won't apply outside the component unless you use global styles (styles.scss)
2. data binding using signals and {{}}
3. Data passing between components __ input()
4. Event listener using output() and EventEmitter


## Questions:
- What is standalone component, router-outlet, signal
- Passing data between components using @Input and @Output
- Angular lifecycle hooks





## @Today I will learn about Angular framework and its features:

- Ngrx store for state management
- Effects for handling side effects
- Services for business logic and data fetching
- |
- Pipes for data transformation _ built-in and custom
- Forms for handling user input
- Routing for navigation
- |
- Directives for manipulating the DOM
- Animations for enhancing user experience


#####
```bash
Seletor <------ Store 
|                 ↑
|                 |
|               Reducer 
|                 ↑
↓                 |
component ---> Actions <--> effects <--> Service <--> API calls
```