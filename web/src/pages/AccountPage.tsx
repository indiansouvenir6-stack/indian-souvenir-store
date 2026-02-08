import { LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { useAuthStore } from "../features/auth/authStore";
import { api } from "../lib/http";
import { Card, CardBody } from "../ui/Card";
import { Button } from "../ui/Button";
import { Link } from "react-router-dom";

export function AccountPage() {
  const user = useAuthStore((s) => s.user)!;
  const refreshToken = useAuthStore((s) => s.refreshToken)!;
  const logout = useAuthStore((s) => s.logout);

  async function onLogout() {
    try {
      await api("/auth/logout", "POST", { refreshToken });
    } catch {}
    logout();
    toast.success("Logged out");
  }

  return (
    <div className="space-y-4 pb-20 md:pb-8">
      <Card>
        <CardBody className="space-y-3">
          <div className="text-xl font-semibold">Account</div>
          <div className="text-sm text-zinc-300">
            Signed in as <span className="font-semibold">{user.email}</span>
          </div>
          <div className="text-sm text-zinc-400">{user.name ? `Name: ${user.name}` : "Name: (not set)"}</div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/orders">
              <Button className="w-full sm:w-auto">View orders</Button>
            </Link>
            <Button onClick={onLogout} className="w-full bg-white/10 text-white hover:bg-white/15 sm:w-auto">
              <LogOut size={16} />
              Logout
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
