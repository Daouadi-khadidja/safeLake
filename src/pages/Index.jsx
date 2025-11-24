import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border bg-card">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold text-primary">safeLake</CardTitle>
          <CardDescription className="text-muted-foreground">
            Secure authentication platform
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={() => navigate("/login")}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Sign In
          </Button>
          <Button 
            onClick={() => navigate("/register")}
            variant="outline"
            className="w-full border-border text-foreground hover:bg-secondary"
          >
            Create Account
          </Button>
          <Button 
            onClick={() => navigate("/forgot-password")}
            variant="outline"
            className="w-full border-border text-foreground hover:bg-secondary"
          >
            Forgot Password?
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
