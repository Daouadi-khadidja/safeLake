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
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Users,
  Shield,
  Database,
  Clock,
  Search,
  UserPlus,
  Trash2,
  Edit,
  LogOut,
  TrendingUp,
  Filter,
  ChevronRight,
  CheckCircle,
  XCircle,
  BarChart3,
  Save,
  X,
  Plus,
} from "lucide-react";
import { toast } from "sonner";

const AdminDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("users");
  
  // Modal states
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isDatasetModalOpen, setIsDatasetModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form states
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    role: "User",
    status: "Active"
  });

  const [roleForm, setRoleForm] = useState({
    name: "",
    permissions: []
  });

  const [datasetForm, setDatasetForm] = useState({
    name: "",
    size: "",
    records: "",
    category: "",
    description: ""
  });

  const availablePermissions = ["Read", "Write", "Delete", "Manage Users", "Manage Roles", "Manage Datasets"];
  const categories = ["Customer", "Sales", "Analytics", "Finance", "HR", "Operations"];

  // Mock data with state
  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", lastActive: "2 hours ago" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User", status: "Active", lastActive: "1 hour ago" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Moderator", status: "Inactive", lastActive: "3 days ago" },
  ]);

  const [roles, setRoles] = useState([
    { id: 1, name: "Admin", permissions: ["Read", "Write", "Delete", "Manage Users", "Manage Roles", "Manage Datasets"], users: 5, color: "bg-red-500/10 text-red-500" },
    { id: 2, name: "Moderator", permissions: ["Read", "Write", "Manage Users"], users: 12, color: "bg-blue-500/10 text-blue-500" },
    { id: 3, name: "User", permissions: ["Read"], users: 150, color: "bg-green-500/10 text-green-500" },
  ]);

  const [datasets, setDatasets] = useState([
    { id: 1, name: "Customer Data", size: "2.5 GB", records: 50000, lastUpdated: "2024-01-15", growth: "+12%", category: "Customer", description: "Customer information and profiles" },
    { id: 2, name: "Sales Reports", size: "1.2 GB", records: 25000, lastUpdated: "2024-01-14", growth: "+8%", category: "Sales", description: "Sales performance and metrics" },
    { id: 3, name: "Analytics Data", size: "3.8 GB", records: 75000, lastUpdated: "2024-01-16", growth: "+15%", category: "Analytics", description: "User behavior and analytics" },
  ]);

  const [requests, setRequests] = useState([
    { id: 1, user: "Alice Brown", dataset: "Customer Data", requestDate: "2024-01-10", status: "Pending", priority: "High" },
    { id: 2, user: "Charlie Wilson", dataset: "Sales Reports", requestDate: "2024-01-12", status: "Pending", priority: "Medium" },
    { id: 3, user: "David Lee", dataset: "Analytics Data", requestDate: "2024-01-13", status: "Pending", priority: "Low" },
  ]);

  // Modal handlers
  const openUserModal = (user = null) => {
    setEditingItem(user);
    if (user) {
      setUserForm({ ...user });
    } else {
      setUserForm({ name: "", email: "", role: "User", status: "Active" });
    }
    setIsUserModalOpen(true);
  };

  const openRoleModal = (role = null) => {
    setEditingItem(role);
    if (role) {
      setRoleForm({ name: role.name, permissions: [...role.permissions] });
    } else {
      setRoleForm({ name: "", permissions: [] });
    }
    setIsRoleModalOpen(true);
  };

  const openDatasetModal = (dataset = null) => {
    setEditingItem(dataset);
    if (dataset) {
      setDatasetForm({ ...dataset });
    } else {
      setDatasetForm({ name: "", size: "", records: "", category: "", description: "" });
    }
    setIsDatasetModalOpen(true);
  };

  const closeModals = () => {
    setIsUserModalOpen(false);
    setIsRoleModalOpen(false);
    setIsDatasetModalOpen(false);
    setEditingItem(null);
  };

  // Form handlers
  const handleUserSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      // Update existing user
      setUsers(users.map(user => 
        user.id === editingItem.id 
          ? { ...user, ...userForm }
          : user
      ));
      toast.success("User updated successfully");
    } else {
      // Add new user
      const newUser = {
        id: Math.max(...users.map(u => u.id)) + 1,
        ...userForm,
        lastActive: "Just now"
      };
      setUsers([...users, newUser]);
      toast.success("User added successfully");
    }
    closeModals();
  };

  const handleRoleSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      // Update existing role
      setRoles(roles.map(role => 
        role.id === editingItem.id 
          ? { ...role, ...roleForm }
          : role
      ));
      toast.success("Role updated successfully");
    } else {
      // Add new role
      const newRole = {
        id: Math.max(...roles.map(r => r.id)) + 1,
        ...roleForm,
        users: 0,
        color: "bg-gray-500/10 text-gray-500"
      };
      setRoles([...roles, newRole]);
      toast.success("Role added successfully");
    }
    closeModals();
  };

  const handleDatasetSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      // Update existing dataset
      setDatasets(datasets.map(dataset => 
        dataset.id === editingItem.id 
          ? { ...dataset, ...datasetForm }
          : dataset
      ));
      toast.success("Dataset updated successfully");
    } else {
      // Add new dataset
      const newDataset = {
        id: Math.max(...datasets.map(d => d.id)) + 1,
        ...datasetForm,
        lastUpdated: new Date().toISOString().split('T')[0],
        growth: "+0%"
      };
      setDatasets([...datasets, newDataset]);
      toast.success("Dataset added successfully");
    }
    closeModals();
  };

  const handlePermissionToggle = (permission) => {
    setRoleForm(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  // Delete handlers
  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
    toast.success("User deleted successfully");
  };

  const deleteRole = (id) => {
    setRoles(roles.filter(role => role.id !== id));
    toast.success("Role deleted successfully");
  };

  const deleteDataset = (id) => {
    setDatasets(datasets.filter(dataset => dataset.id !== id));
    toast.success("Dataset deleted successfully");
  };

  // Request handlers
  const handleApprove = (id) => {
    setRequests(requests.filter(req => req.id !== id));
    toast.success(`Access request #${id} approved`);
  };

  const handleReject = (id) => {
    setRequests(requests.filter(req => req.id !== id));
    toast.error(`Access request #${id} rejected`);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Active":
      case "Success":
        return <CheckCircle className="h-4 w-4" />;
      case "Inactive":
      case "Denied":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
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
                  Administrative Control Center
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold text-foreground">Admin User</p>
              <p className="text-sm text-muted-foreground">System Administrator</p>
            </div>
            <Button
              variant="outline"
              className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-secondary/50 transition-all duration-200"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Total Users
              </CardTitle>
              <div className="p-2 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform">
                <Users className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-1">{users.length}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3 text-green-500" />
                +{users.filter(u => u.status === 'Active').length} active
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Active Roles
              </CardTitle>
              <div className="p-2 bg-blue-500/10 rounded-lg group-hover:scale-110 transition-transform">
                <Shield className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-500 mb-1">{roles.length}</div>
              <p className="text-xs text-muted-foreground">System roles</p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Datasets
              </CardTitle>
              <div className="p-2 bg-green-500/10 rounded-lg group-hover:scale-110 transition-transform">
                <Database className="h-4 w-4 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500 mb-1">{datasets.length}</div>
              <p className="text-xs text-muted-foreground">Managed datasets</p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-semibold text-foreground/80">
                Pending Requests
              </CardTitle>
              <div className="p-2 bg-purple-500/10 rounded-lg group-hover:scale-110 transition-transform">
                <Clock className="h-4 w-4 text-purple-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-500 mb-1">{requests.length}</div>
              <p className="text-xs text-muted-foreground">Awaiting review</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-secondary/30 backdrop-blur-sm border border-border/50 p-1 rounded-xl">
            <TabsTrigger
              value="users"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg transition-all duration-200"
            >
              <Users className="mr-2 h-4 w-4" />
              Users
            </TabsTrigger>
            <TabsTrigger
              value="roles"
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white rounded-lg transition-all duration-200"
            >
              <Shield className="mr-2 h-4 w-4" />
              Roles
            </TabsTrigger>
            <TabsTrigger
              value="datasets"
              className="data-[state=active]:bg-green-500 data-[state=active]:text-white rounded-lg transition-all duration-200"
            >
              <Database className="mr-2 h-4 w-4" />
              Datasets
            </TabsTrigger>
            <TabsTrigger
              value="requests"
              className="data-[state=active]:bg-purple-500 data-[state=active]:text-white rounded-lg transition-all duration-200"
            >
              <Clock className="mr-2 h-4 w-4" />
              Requests
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      Users Management
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Manage user accounts and permissions
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-background border-border/50 text-foreground w-64"
                      />
                    </div>
                    <Button variant="outline" className="border-border/50">
                      <Filter className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                    <Button 
                      className="bg-primary text-primary-foreground"
                      onClick={() => openUserModal()}
                    >
                      <UserPlus className="mr-2 h-4 w-4" />
                      Add User
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-secondary/30 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${
                          user.status === "Active" 
                            ? "bg-green-500/10 text-green-500" 
                            : "bg-gray-400/10 text-gray-500"
                        }`}>
                          {getStatusIcon(user.status)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {user.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {user.email} • Last active {user.lastActive}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={`px-3 py-1 ${
                          user.role === "Admin" ? "bg-red-500/20 text-red-500 border-red-500/20" :
                          user.role === "Moderator" ? "bg-blue-500/20 text-blue-500 border-blue-500/20" :
                          "bg-green-500/20 text-green-500 border-green-500/20"
                        }`}>
                          {user.role}
                        </Badge>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="rounded-lg hover:bg-secondary"
                            onClick={() => openUserModal(user)}
                          >
                            <Edit className="h-4 w-4 text-primary" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="rounded-lg hover:bg-red-100"
                            onClick={() => deleteUser(user.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roles Tab */}
          <TabsContent value="roles" className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      Roles Management
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Configure roles and permissions
                    </CardDescription>
                  </div>
                  <Button 
                    className="bg-primary text-primary-foreground"
                    onClick={() => openRoleModal()}
                  >
                    <Shield className="mr-2 h-4 w-4" />
                    Add Role
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {roles.map((role) => (
                    <Card
                      key={role.id}
                      className="border-border/50 bg-background/50 hover:bg-secondary/30 hover:shadow-lg transition-all duration-300 group"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <Shield className="h-5 w-5 text-primary" />
                          </div>
                          <Badge className={role.color}>
                            {role.users} users
                          </Badge>
                        </div>
                        <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {role.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-foreground">Permissions:</p>
                          <div className="flex gap-2 flex-wrap">
                            {role.permissions.map((perm) => (
                              <Badge 
                                key={perm} 
                                variant="outline" 
                                className="text-xs border-primary/20 text-primary bg-primary/5"
                              >
                                {perm}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1 border-border/50"
                            onClick={() => openRoleModal(role)}
                          >
                            <Edit className="mr-2 h-3 w-3" />
                            Edit
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-border/50 text-red-500 hover:text-red-600"
                            onClick={() => deleteRole(role.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Datasets Tab */}
          <TabsContent value="datasets" className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      Datasets Management
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Manage uploaded datasets and storage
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
                    <Button 
                      className="bg-primary text-primary-foreground"
                      onClick={() => openDatasetModal()}
                    >
                      <Database className="mr-2 h-4 w-4" />
                      Add Dataset
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {datasets.map((dataset) => (
                    <div
                      key={dataset.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-secondary/30 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Database className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {dataset.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {dataset.category} • {dataset.records.toLocaleString()} records • Updated {dataset.lastUpdated}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-semibold text-foreground">{dataset.size}</p>
                          <p className="text-sm text-green-500">{dataset.growth}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="rounded-lg hover:bg-secondary"
                            onClick={() => openDatasetModal(dataset)}
                          >
                            <Edit className="h-4 w-4 text-primary" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="rounded-lg hover:bg-red-100"
                            onClick={() => deleteDataset(dataset.id)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      Pending Requests
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Approve or reject data access requests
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
                  {requests.map((req) => (
                    <div
                      key={req.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-secondary/30 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-500/10 rounded-lg">
                          <Clock className="h-5 w-5 text-purple-500" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {req.user}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {req.dataset} • Requested {req.requestDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={`px-3 py-1 ${
                          req.priority === "High" ? "bg-red-500/20 text-red-500 border-red-500/20" :
                          req.priority === "Medium" ? "bg-yellow-500/20 text-yellow-500 border-yellow-500/20" :
                          "bg-green-500/20 text-green-500 border-green-500/20"
                        }`}>
                          {req.priority}
                        </Badge>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleApprove(req.id)}
                            className="bg-green-500 hover:bg-green-600 text-white"
                          >
                            <CheckCircle className="mr-2 h-3 w-3" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleReject(req.id)}
                          >
                            <XCircle className="mr-2 h-3 w-3" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Add/Edit User Modal */}
      <Dialog open={isUserModalOpen} onOpenChange={setIsUserModalOpen}>
        <DialogContent className="bg-background border-border/50">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit User' : 'Add New User'}</DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update user information' : 'Create a new user account'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUserSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={userForm.name}
                onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                placeholder="Enter full name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                placeholder="Enter email address"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select value={userForm.role} onValueChange={(value) => setUserForm({...userForm, role: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role.name} value={role.name}>{role.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={userForm.status} onValueChange={(value) => setUserForm({...userForm, status: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeModals}>
                Cancel
              </Button>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                {editingItem ? 'Update User' : 'Add User'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add/Edit Role Modal */}
      <Dialog open={isRoleModalOpen} onOpenChange={setIsRoleModalOpen}>
        <DialogContent className="bg-background border-border/50 max-w-md">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Role' : 'Add New Role'}</DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update role permissions' : 'Create a new role with specific permissions'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleRoleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="roleName">Role Name</Label>
              <Input
                id="roleName"
                value={roleForm.name}
                onChange={(e) => setRoleForm({...roleForm, name: e.target.value})}
                placeholder="Enter role name"
                required
              />
            </div>
            <div className="space-y-3">
              <Label>Permissions</Label>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {availablePermissions.map((permission) => (
                  <div key={permission} className="flex items-center space-x-2">
                    <Checkbox
                      id={permission}
                      checked={roleForm.permissions.includes(permission)}
                      onCheckedChange={() => handlePermissionToggle(permission)}
                    />
                    <label
                      htmlFor={permission}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {permission}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeModals}>
                Cancel
              </Button>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                {editingItem ? 'Update Role' : 'Add Role'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add/Edit Dataset Modal */}
      <Dialog open={isDatasetModalOpen} onOpenChange={setIsDatasetModalOpen}>
        <DialogContent className="bg-background border-border/50">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Dataset' : 'Add New Dataset'}</DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update dataset information' : 'Add a new dataset to the system'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleDatasetSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="datasetName">Dataset Name</Label>
              <Input
                id="datasetName"
                value={datasetForm.name}
                onChange={(e) => setDatasetForm({...datasetForm, name: e.target.value})}
                placeholder="Enter dataset name"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="size">Size</Label>
                <Input
                  id="size"
                  value={datasetForm.size}
                  onChange={(e) => setDatasetForm({...datasetForm, size: e.target.value})}
                  placeholder="e.g., 2.5 GB"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="records">Records</Label>
                <Input
                  id="records"
                  type="number"
                  value={datasetForm.records}
                  onChange={(e) => setDatasetForm({...datasetForm, records: e.target.value})}
                  placeholder="Number of records"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={datasetForm.category} onValueChange={(value) => setDatasetForm({...datasetForm, category: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={datasetForm.description}
                onChange={(e) => setDatasetForm({...datasetForm, description: e.target.value})}
                placeholder="Enter dataset description"
                rows={3}
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={closeModals}>
                Cancel
              </Button>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                {editingItem ? 'Update Dataset' : 'Add Dataset'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminDashboard;