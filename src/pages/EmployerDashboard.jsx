import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Shield,
  Clock,
  Database,
  Eye,
  FileText,
  Search,
  Send,
  User,
  TrendingUp,
  Download,
  Filter,
  Plus,
  ChevronRight,
  BarChart3,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

const EmployerDashboard = () => {
  const [requestDataset, setRequestDataset] = useState("");
  const [requestReason, setRequestReason] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("permissions");

  const mockPermissions = [
    {
      id: 1,
      resource: "Customer Data",
      level: "Read",
      grantedBy: "Admin",
      grantedDate: "2024-01-10",
      icon: <User className="h-4 w-4" />,
    },
    {
      id: 2,
      resource: "Sales Reports",
      level: "Read/Write",
      grantedBy: "Manager",
      grantedDate: "2024-01-05",
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      id: 3,
      resource: "Analytics Data",
      level: "Read",
      grantedBy: "Admin",
      grantedDate: "2024-01-15",
      icon: <TrendingUp className="h-4 w-4" />,
    },
  ];

  const mockAccessLogs = [
    {
      id: 1,
      action: "View Dataset",
      resource: "Customer Data",
      timestamp: "2024-01-16 10:30:00",
      status: "Success",
      icon: <CheckCircle className="h-4 w-4" />,
    },
    {
      id: 2,
      action: "Download Report",
      resource: "Sales Reports",
      timestamp: "2024-01-16 09:15:00",
      status: "Success",
      icon: <CheckCircle className="h-4 w-4" />,
    },
    {
      id: 3,
      action: "View Dataset",
      resource: "Analytics Data",
      timestamp: "2024-01-15 14:20:00",
      status: "Denied",
      icon: <XCircle className="h-4 w-4" />,
    },
    {
      id: 4,
      action: "Export Data",
      resource: "Customer Data",
      timestamp: "2024-01-15 11:45:00",
      status: "Success",
      icon: <CheckCircle className="h-4 w-4" />,
    },
  ];

  const mockDatasets = [
    {
      id: 1,
      name: "Customer Data",
      size: "2.5 GB",
      records: 50000,
      lastAccessed: "2024-01-16",
      permission: "Read",
      category: "Customer",
      growth: "+12%",
      icon: <User className="h-5 w-5" />,
    },
    {
      id: 2,
      name: "Sales Reports",
      size: "1.2 GB",
      records: 25000,
      lastAccessed: "2024-01-16",
      permission: "Read/Write",
      category: "Sales",
      growth: "+8%",
      icon: <BarChart3 className="h-5 w-5" />,
    },
    {
      id: 3,
      name: "Analytics Data",
      size: "3.1 GB",
      records: 75000,
      lastAccessed: "2024-01-15",
      permission: "Read",
      category: "Analytics",
      growth: "+15%",
      icon: <TrendingUp className="h-5 w-5" />,
    },
  ];

  const handleRequestAccess = () => {
    if (!requestDataset || !requestReason) {
      toast.error("Please fill in all fields");
      return;
    }

    toast.success("Access request submitted successfully");
    setRequestDataset("");
    setRequestReason("");
  };

  const handleViewDataset = (datasetName) => {
    toast.success(`Opening ${datasetName}...`);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Success":
        return <CheckCircle className="h-4 w-4" />;
      case "Denied":
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  safeLake
                </h1>
                <p className="text-muted-foreground font-medium">
                  Employer Data Access Portal
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold text-foreground">John Doe</p>
              <p className="text-sm text-muted-foreground">Employer</p>
            </div>
            <Button
              variant="outline"
              className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-secondary/50 transition-all duration-200"
            >
              <User className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Active Permissions
              </CardTitle>
              <div className="p-2 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform">
                <Shield className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-1">
                {mockPermissions.length}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3 text-green-500" />
                +2 this month
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Access Logs
              </CardTitle>
              <div className="p-2 bg-blue-500/10 rounded-lg group-hover:scale-110 transition-transform">
                <Clock className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500 mb-1">
                {mockAccessLogs.length}
              </div>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Available Datasets
              </CardTitle>
              <div className="p-2 bg-green-500/10 rounded-lg group-hover:scale-110 transition-transform">
                <Database className="h-4 w-4 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500 mb-1">
                {mockDatasets.length}
              </div>
              <p className="text-xs text-muted-foreground">Accessible resources</p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Data Usage
              </CardTitle>
              <div className="p-2 bg-purple-500/10 rounded-lg group-hover:scale-110 transition-transform">
                <BarChart3 className="h-4 w-4 text-purple-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-500 mb-1">
                6.8 GB
              </div>
              <p className="text-xs text-muted-foreground">Total accessed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-secondary/30 backdrop-blur-sm border border-border/50 p-1 rounded-xl">
            <TabsTrigger
              value="permissions"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg transition-all duration-200"
            >
              <Shield className="mr-2 h-4 w-4" />
              Permissions
            </TabsTrigger>
            <TabsTrigger
              value="logs"
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-lg transition-all duration-200"
            >
              <Clock className="mr-2 h-4 w-4" />
              Access Logs
            </TabsTrigger>
            <TabsTrigger
              value="request"
              className="data-[state=active]:bg-green-500 data-[state=active]:text-white rounded-lg transition-all duration-200"
            >
              <Plus className="mr-2 h-4 w-4" />
              Request Access
            </TabsTrigger>
            <TabsTrigger
              value="datasets"
              className="data-[state=active]:bg-purple-500 data-[state=active]:text-white rounded-lg transition-all duration-200"
            >
              <Database className="mr-2 h-4 w-4" />
              My Datasets
            </TabsTrigger>
          </TabsList>

          {/* Permissions Tab */}
          <TabsContent value="permissions" className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      Access Permissions
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Your current data access levels and permissions
                    </CardDescription>
                  </div>
                  <Button variant="outline" className="border-border/50">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPermissions.map((permission) => (
                    <div
                      key={permission.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-secondary/30 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          {permission.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {permission.resource}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Granted by {permission.grantedBy} • {permission.grantedDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className="bg-primary/20 text-primary border-primary/20 px-3 py-1">
                          {permission.level}
                        </Badge>
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Access Logs Tab */}
          <TabsContent value="logs" className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      Access History
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Track your data access activities and status
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search activities..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-background border-border/50 text-foreground w-64"
                      />
                    </div>
                    <Button variant="outline" className="border-border/50">
                      <Filter className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAccessLogs.map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-secondary/30 transition-all duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-2 rounded-full ${
                            log.status === "Success"
                              ? "bg-green-500/10 text-green-500"
                              : "bg-red-500/10 text-red-500"
                          }`}
                        >
                          {getStatusIcon(log.status)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {log.action}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {log.resource} • {log.timestamp}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={log.status === "Success" ? "default" : "destructive"}
                        className={
                          log.status === "Success"
                            ? "bg-green-500/20 text-green-500 border-green-500/20"
                            : "bg-red-500/20 text-red-500 border-red-500/20"
                        }
                      >
                        {log.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Request Access Tab */}
          <TabsContent value="request" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    Request Data Access
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Submit a request for additional dataset permissions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-foreground">
                      Dataset Name
                    </label>
                    <Input
                      placeholder="Enter the dataset you need access to..."
                      value={requestDataset}
                      onChange={(e) => setRequestDataset(e.target.value)}
                      className="bg-background border-border/50 text-foreground"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-foreground">
                      Business Justification
                    </label>
                    <Textarea
                      placeholder="Explain why you need access and how you'll use the data..."
                      value={requestReason}
                      onChange={(e) => setRequestReason(e.target.value)}
                      className="bg-background border-border/50 text-foreground min-h-32 resize-none"
                    />
                  </div>

                  <Button
                    onClick={handleRequestAccess}
                    className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Submit Access Request
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    Available Datasets
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Datasets you can request access to
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockDatasets.map((dataset) => (
                    <div
                      key={dataset.id}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border/50 bg-background/50 hover:bg-secondary/30 transition-all duration-200 cursor-pointer"
                      onClick={() => setRequestDataset(dataset.name)}
                    >
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {dataset.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground text-sm">
                          {dataset.name}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {dataset.records.toLocaleString()} records
                        </p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {dataset.category}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Datasets Tab */}
          <TabsContent value="datasets" className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      My Datasets
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Access and manage your available datasets
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search datasets..."
                        className="pl-10 bg-background border-border/50 text-foreground w-64"
                      />
                    </div>
                    <Button variant="outline" className="border-border/50">
                      <Filter className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockDatasets.map((dataset) => (
                    <Card
                      key={dataset.id}
                      className="border-border/50 bg-background/50 hover:bg-secondary/30 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                      onClick={() => handleViewDataset(dataset.name)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            {dataset.icon}
                          </div>
                          <Badge
                            variant="outline"
                            className="bg-primary/10 text-primary border-primary/20"
                          >
                            {dataset.permission}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {dataset.name}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground">
                          {dataset.category} • {dataset.size}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Records:</span>
                          <span className="font-semibold text-foreground">
                            {dataset.records.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Growth:</span>
                          <span className="font-semibold text-green-500">
                            {dataset.growth}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Last Access:</span>
                          <span className="font-semibold text-foreground">
                            {dataset.lastAccessed}
                          </span>
                        </div>
                        <Button
                          size="sm"
                          className="w-full mt-4 bg-primary/10 hover:bg-primary/20 text-primary border-primary/20"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View Dataset
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default EmployerDashboard;