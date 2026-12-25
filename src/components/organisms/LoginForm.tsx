import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { strings } from '@/config/strings';

/**
 * Sign-in UI only. No authentication is connected yet, so the fields and the
 * submit button are disabled and the form has no action: nothing is sent anywhere.
 */
export function LoginForm() {
  return (
    <form aria-describedby="login-status" className="space-y-5">
      <Input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        label={strings.login.email}
        disabled
      />
      <Input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        label={strings.login.password}
        disabled
      />
      <Button type="submit" disabled>
        {strings.login.submit}
      </Button>
      <p id="login-status" className="text-ink-muted text-sm">
        {strings.login.notConnected}
      </p>
    </form>
  );
}
