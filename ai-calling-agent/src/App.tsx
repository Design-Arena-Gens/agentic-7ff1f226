import { useState } from 'react'
import { Phone, Bot, TrendingUp, DollarSign, Settings, Users, BarChart3, PhoneCall, Clock, CheckCircle, XCircle, Play, Pause, Plus, Edit, Trash2, CreditCard, Package } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import './App.css'

interface Agent {
  id: string
  name: string
  status: 'active' | 'paused' | 'inactive'
  voice: string
  language: string
  callsToday: number
  successRate: number
  avgDuration: string
}

interface CallLog {
  id: string
  agentName: string
  customerName: string
  duration: string
  status: 'completed' | 'failed' | 'missed'
  timestamp: string
  outcome: string
}

interface PricingPlan {
  id: string
  name: string
  price: number
  calls: number
  features: string[]
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isCreateAgentOpen, setIsCreateAgentOpen] = useState(false)
  const [newAgentName, setNewAgentName] = useState('')
  const [newAgentVoice, setNewAgentVoice] = useState('professional')
  const [newAgentLanguage, setNewAgentLanguage] = useState('english')
  const [newAgentPrompt, setNewAgentPrompt] = useState('')

  const [agents, setAgents] = useState<Agent[]>([
    {
      id: '1',
      name: 'Sales Assistant',
      status: 'active',
      voice: 'Professional Female',
      language: 'English',
      callsToday: 47,
      successRate: 68,
      avgDuration: '4:32'
    },
    {
      id: '2',
      name: 'Customer Support',
      status: 'active',
      voice: 'Friendly Male',
      language: 'English',
      callsToday: 89,
      successRate: 92,
      avgDuration: '6:15'
    },
    {
      id: '3',
      name: 'Appointment Scheduler',
      status: 'paused',
      voice: 'Professional Female',
      language: 'Spanish',
      callsToday: 23,
      successRate: 75,
      avgDuration: '3:48'
    }
  ])

  const callLogs: CallLog[] = [
    { id: '1', agentName: 'Sales Assistant', customerName: 'John Smith', duration: '5:23', status: 'completed', timestamp: '2 mins ago', outcome: 'Meeting scheduled' },
    { id: '2', agentName: 'Customer Support', customerName: 'Sarah Johnson', duration: '7:45', status: 'completed', timestamp: '8 mins ago', outcome: 'Issue resolved' },
    { id: '3', agentName: 'Sales Assistant', customerName: 'Mike Brown', duration: '2:15', status: 'failed', timestamp: '15 mins ago', outcome: 'No answer' },
    { id: '4', agentName: 'Appointment Scheduler', customerName: 'Emily Davis', duration: '4:30', status: 'completed', timestamp: '23 mins ago', outcome: 'Appointment set' },
    { id: '5', agentName: 'Customer Support', customerName: 'Robert Wilson', duration: '9:12', status: 'completed', timestamp: '35 mins ago', outcome: 'Escalated to human' }
  ]

  const pricingPlans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: 99,
      calls: 500,
      features: ['1 AI Agent', 'Basic Analytics', 'Email Support', 'Standard Voice Quality']
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 299,
      calls: 2000,
      features: ['5 AI Agents', 'Advanced Analytics', 'Priority Support', 'Premium Voice Quality', 'Custom Prompts', 'API Access']
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 999,
      calls: 10000,
      features: ['Unlimited AI Agents', 'Real-time Analytics', '24/7 Support', 'Ultra HD Voice', 'White Label', 'Dedicated Account Manager', 'Custom Integration']
    }
  ]

  const callVolumeData = [
    { name: 'Mon', calls: 120, successful: 85 },
    { name: 'Tue', calls: 145, successful: 102 },
    { name: 'Wed', calls: 165, successful: 118 },
    { name: 'Thu', calls: 138, successful: 95 },
    { name: 'Fri', calls: 189, successful: 142 },
    { name: 'Sat', calls: 95, successful: 68 },
    { name: 'Sun', calls: 78, successful: 55 }
  ]

  const outcomeData = [
    { name: 'Successful', value: 665, color: '#10b981' },
    { name: 'Failed', value: 165, color: '#ef4444' },
    { name: 'Missed', value: 100, color: '#f59e0b' }
  ]

  const handleCreateAgent = () => {
    if (newAgentName.trim()) {
      const newAgent: Agent = {
        id: String(agents.length + 1),
        name: newAgentName,
        status: 'active',
        voice: newAgentVoice === 'professional' ? 'Professional Female' : 'Friendly Male',
        language: newAgentLanguage === 'english' ? 'English' : 'Spanish',
        callsToday: 0,
        successRate: 0,
        avgDuration: '0:00'
      }
      setAgents([...agents, newAgent])
      setNewAgentName('')
      setNewAgentPrompt('')
      setIsCreateAgentOpen(false)
    }
  }

  const toggleAgentStatus = (id: string) => {
    setAgents(agents.map(agent => {
      if (agent.id === id) {
        return {
          ...agent,
          status: agent.status === 'active' ? 'paused' : 'active'
        }
      }
      return agent
    }))
  }

  const deleteAgent = (id: string) => {
    setAgents(agents.filter(agent => agent.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">AI Calling Agent</h1>
                <p className="text-sm text-slate-500">Enterprise Communication Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="px-3 py-1">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                All Systems Operational
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white p-1 shadow-sm">
            <TabsTrigger value="dashboard" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="agents" className="gap-2">
              <Bot className="w-4 h-4" />
              AI Agents
            </TabsTrigger>
            <TabsTrigger value="calls" className="gap-2">
              <PhoneCall className="w-4 h-4" />
              Call Logs
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="pricing" className="gap-2">
              <DollarSign className="w-4 h-4" />
              Pricing & Billing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Total Calls Today</CardTitle>
                  <PhoneCall className="w-4 h-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">159</div>
                  <p className="text-xs text-green-600 mt-1">+12% from yesterday</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Success Rate</CardTitle>
                  <CheckCircle className="w-4 h-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">78%</div>
                  <p className="text-xs text-green-600 mt-1">+5% from last week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Active Agents</CardTitle>
                  <Bot className="w-4 h-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">{agents.filter(a => a.status === 'active').length}</div>
                  <p className="text-xs text-slate-600 mt-1">of {agents.length} total agents</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Avg Call Duration</CardTitle>
                  <Clock className="w-4 h-4 text-slate-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">5:24</div>
                  <p className="text-xs text-slate-600 mt-1">minutes per call</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Call Volume (Last 7 Days)</CardTitle>
                  <CardDescription>Total calls vs successful calls</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={callVolumeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="calls" fill="#3b82f6" name="Total Calls" />
                      <Bar dataKey="successful" fill="#10b981" name="Successful" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Call Outcomes</CardTitle>
                  <CardDescription>Distribution of call results</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={outcomeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {outcomeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Calls</CardTitle>
                <CardDescription>Latest call activity from your AI agents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {callLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          log.status === 'completed' ? 'bg-green-100' : log.status === 'failed' ? 'bg-red-100' : 'bg-yellow-100'
                        }`}>
                          {log.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : log.status === 'failed' ? (
                            <XCircle className="w-5 h-5 text-red-600" />
                          ) : (
                            <Clock className="w-5 h-5 text-yellow-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{log.customerName}</p>
                          <p className="text-sm text-slate-500">{log.agentName} • {log.timestamp}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-slate-900">{log.duration}</p>
                        <p className="text-sm text-slate-500">{log.outcome}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="agents" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">AI Agents</h2>
                <p className="text-slate-600">Manage your AI calling agents</p>
              </div>
              <Dialog open={isCreateAgentOpen} onOpenChange={setIsCreateAgentOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Create New Agent
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Create New AI Agent</DialogTitle>
                    <DialogDescription>
                      Configure your new AI calling agent
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="agent-name">Agent Name</Label>
                      <Input
                        id="agent-name"
                        placeholder="e.g., Sales Assistant"
                        value={newAgentName}
                        onChange={(e) => setNewAgentName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="voice">Voice Type</Label>
                      <Select value={newAgentVoice} onValueChange={setNewAgentVoice}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professional">Professional Female</SelectItem>
                          <SelectItem value="friendly">Friendly Male</SelectItem>
                          <SelectItem value="casual">Casual Female</SelectItem>
                          <SelectItem value="authoritative">Authoritative Male</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select value={newAgentLanguage} onValueChange={setNewAgentLanguage}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="spanish">Spanish</SelectItem>
                          <SelectItem value="french">French</SelectItem>
                          <SelectItem value="german">German</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="prompt">System Prompt</Label>
                      <Textarea
                        id="prompt"
                        placeholder="Define the agent's behavior and personality..."
                        value={newAgentPrompt}
                        onChange={(e) => setNewAgentPrompt(e.target.value)}
                        rows={4}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsCreateAgentOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCreateAgent}>
                      Create Agent
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {agents.map((agent) => (
                <Card key={agent.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <Bot className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{agent.name}</CardTitle>
                          <CardDescription>{agent.voice} • {agent.language}</CardDescription>
                        </div>
                      </div>
                      <Badge variant={agent.status === 'active' ? 'default' : 'secondary'}>
                        {agent.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-slate-600">Calls Today</p>
                        <p className="text-2xl font-bold text-slate-900">{agent.callsToday}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Success Rate</p>
                        <p className="text-2xl font-bold text-slate-900">{agent.successRate}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Avg Duration</p>
                        <p className="text-2xl font-bold text-slate-900">{agent.avgDuration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-4 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => toggleAgentStatus(agent.id)}
                      >
                        {agent.status === 'active' ? (
                          <>
                            <Pause className="w-4 h-4 mr-2" />
                            Pause
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Activate
                          </>
                        )}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteAgent(agent.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="calls" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Call Logs</h2>
              <p className="text-slate-600">Complete history of all calls</p>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Status</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Agent</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Outcome</TableHead>
                      <TableHead>Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {callLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell>
                          <Badge variant={log.status === 'completed' ? 'default' : log.status === 'failed' ? 'destructive' : 'secondary'}>
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{log.customerName}</TableCell>
                        <TableCell>{log.agentName}</TableCell>
                        <TableCell>{log.duration}</TableCell>
                        <TableCell>{log.outcome}</TableCell>
                        <TableCell className="text-slate-500">{log.timestamp}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
              <p className="text-slate-600">Detailed performance metrics</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Total Calls (30 Days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-slate-900">4,892</div>
                  <p className="text-sm text-green-600 mt-2">+23% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Revenue Generated</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-slate-900">$12,450</div>
                  <p className="text-sm text-green-600 mt-2">+18% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Customer Satisfaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-slate-900">4.8/5</div>
                  <p className="text-sm text-green-600 mt-2">+0.3 from last month</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
                <CardDescription>Call success rate over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={callVolumeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} name="Total Calls" />
                    <Line type="monotone" dataKey="successful" stroke="#10b981" strokeWidth={2} name="Successful Calls" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Agents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {agents.map((agent, index) => (
                      <div key={agent.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{agent.name}</p>
                            <p className="text-sm text-slate-500">{agent.callsToday} calls today</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-slate-900">{agent.successRate}%</p>
                          <p className="text-sm text-slate-500">success</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Call Distribution by Hour</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={[
                      { hour: '9AM', calls: 45 },
                      { hour: '10AM', calls: 62 },
                      { hour: '11AM', calls: 78 },
                      { hour: '12PM', calls: 55 },
                      { hour: '1PM', calls: 48 },
                      { hour: '2PM', calls: 71 },
                      { hour: '3PM', calls: 89 },
                      { hour: '4PM', calls: 67 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hour" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="calls" fill="#8b5cf6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Pricing & Billing</h2>
              <p className="text-slate-600">Choose the perfect plan for your business</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan) => (
                <Card key={plan.id} className={plan.id === 'professional' ? 'border-2 border-blue-500 shadow-lg' : ''}>
                  {plan.id === 'professional' && (
                    <div className="bg-blue-500 text-white text-center py-2 text-sm font-medium rounded-t-lg">
                      Most Popular
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-slate-900">${plan.price}</span>
                      <span className="text-slate-600">/month</span>
                    </div>
                    <CardDescription className="mt-2">
                      {plan.calls.toLocaleString()} calls per month
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-6" variant={plan.id === 'professional' ? 'default' : 'outline'}>
                      <CreditCard className="w-4 h-4 mr-2" />
                      {plan.id === 'professional' ? 'Upgrade Now' : 'Select Plan'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Current Usage</CardTitle>
                <CardDescription>Your usage for the current billing period</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Calls Used</span>
                    <span className="text-sm font-medium text-slate-900">159 / 2,000</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '8%' }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-sm text-slate-600">Current Plan</p>
                    <p className="text-lg font-bold text-slate-900">Professional</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Next Billing Date</p>
                    <p className="text-lg font-bold text-slate-900">Nov 25, 2025</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Monthly Cost</p>
                    <p className="text-lg font-bold text-slate-900">$299.00</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>White Label & Reseller Options</CardTitle>
                <CardDescription>Sell AI calling agents to your clients</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 mb-2">Become a Reseller</h3>
                      <p className="text-slate-700 mb-4">
                        White label our AI calling platform and sell it to your clients under your own brand. 
                        Set your own pricing, manage multiple client accounts, and earn recurring revenue.
                      </p>
                      <ul className="space-y-2 mb-4">
                        <li className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Custom branding and domain</span>
                        </li>
                        <li className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Multi-tenant client management</span>
                        </li>
                        <li className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Flexible pricing controls</span>
                        </li>
                        <li className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span>Priority support and training</span>
                        </li>
                      </ul>
                      <Button className="gap-2">
                        <Users className="w-4 h-4" />
                        Apply for Reseller Program
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App
