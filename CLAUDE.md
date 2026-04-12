## Inertia Rails Stack

- **Frontend**: React with @inertiajs/react 3.0.3
- **Serialization**: `render inertia: { key: value }` with `as_json`. The `alba-inertia` skill does NOT apply — ignore it.
- **UI**: shadcn/ui adapted for Inertia. NEVER react-hook-form, zod, FormField, FormItem, or FormMessage — use Inertia `<Form>` with plain shadcn inputs.
- **Testing**: Minitest. Load references/minitest.md from inertia-rails-testing for assertions.
- **Architecture**: Server owns routing, data, and auth. React renders only. See `inertia-rails-architecture` for the decision matrix.
