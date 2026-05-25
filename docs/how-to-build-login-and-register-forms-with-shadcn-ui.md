# How to build login and register forms with shadcn/ui

## When to use

Email/password UI wired to Better Auth client.

## Pages

- `src/app/login/page.tsx` → `<AuthForm mode="login" />`
- `src/app/register/page.tsx` → `<AuthForm mode="register" />`

## Shared form component

`src/components/auth/auth-form.tsx` (client component):

1. **State**: `email`, `password`, `name` (register only), `loading`
2. **Submit**:
   - Register: `authClient.signUp.email({ email, password, name })`
   - Login: `authClient.signIn.email({ email, password })`
3. **On success**: `router.push("/dashboard")` + `router.refresh()`
4. **On error**: `toast.error(error.message)`
5. **UI**: `Card`, `Input`, `Label`, `Button`, link to other page

## Card styling (neon theme)

Tasklume wraps the form in a glass card:

```tsx
<Card className="glass-panel neon-border-gradient w-full max-w-md ring-0">
  <CardTitle>
    <span className="text-gradient">Welcome back</span>
  </CardTitle>
```

See [how-to-build-a-neon-purple-green-gradient-theme-with-glass-panels-in-tailwind-v4.md](./how-to-build-a-neon-purple-green-gradient-theme-with-glass-panels-in-tailwind-v4.md).

## shadcn pieces

```tsx
<Card>
  <CardHeader>
    <CardTitle>...</CardTitle>
    <CardDescription>...</CardDescription>
  </CardHeader>
  <CardContent>
    <Label htmlFor="email">Email</Label>
    <Input id="email" type="email" required />
  </CardContent>
  <CardFooter>
    <Button type="submit">Sign in</Button>
  </CardFooter>
</Card>
```

## Password rules

- `minLength={8}` on input (align with your auth policy)
- `autoComplete="new-password"` vs `current-password`

## Middleware interaction

Logged-in users hitting `/login` are redirected to `/dashboard` — see middleware doc.

## Related docs

- [how-to-create-better-auth-react-client-for-sign-in-and-sign-up.md](./how-to-create-better-auth-react-client-for-sign-in-and-sign-up.md)

## Related files

- `src/components/auth/auth-form.tsx`
- `src/app/login/page.tsx`
- `src/app/register/page.tsx`
