
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, User, School, Calendar } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

interface Child {
  id: string;
  name: string;
  grade: string;
  age: number;
  school: string;
  dateAdded: string;
}

const AddChildForm = () => {
  const [children, setChildren] = useState<Child[]>([
    {
      id: '1',
      name: 'Adebayo Johnson',
      grade: 'Grade 5',
      age: 10,
      school: 'Lagos Elementary',
      dateAdded: '2024-01-15'
    },
    {
      id: '2',
      name: 'Kemi Johnson',
      grade: 'Grade 3',
      age: 8,
      school: 'Lagos Elementary',
      dateAdded: '2024-01-15'
    }
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    age: '',
    school: ''
  });

  const handleAddChild = () => {
    if (!formData.name || !formData.grade || !formData.age) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const newChild: Child = {
      id: Date.now().toString(),
      name: formData.name,
      grade: formData.grade,
      age: parseInt(formData.age),
      school: formData.school || 'Not specified',
      dateAdded: new Date().toISOString().split('T')[0]
    };

    setChildren([...children, newChild]);
    
    toast({
      title: "Child Added Successfully",
      description: `${formData.name} has been added to your children list`
    });

    setFormData({
      name: '',
      grade: '',
      age: '',
      school: ''
    });
    setIsDialogOpen(false);
  };

  const handleRemoveChild = (childId: string) => {
    setChildren(children.filter(child => child.id !== childId));
    toast({
      title: "Child Removed",
      description: "Child has been removed from your list"
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">My Children</h2>
          <p className="text-gray-600">Manage your children's profiles and track their progress</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Child
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Child</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="childName">Child's Name *</Label>
                <Input
                  id="childName"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter child's full name"
                />
              </div>
              <div>
                <Label htmlFor="childGrade">Grade *</Label>
                <Select value={formData.grade} onValueChange={(value) => setFormData({ ...formData, grade: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Grade 1">Grade 1</SelectItem>
                    <SelectItem value="Grade 2">Grade 2</SelectItem>
                    <SelectItem value="Grade 3">Grade 3</SelectItem>
                    <SelectItem value="Grade 4">Grade 4</SelectItem>
                    <SelectItem value="Grade 5">Grade 5</SelectItem>
                    <SelectItem value="Grade 6">Grade 6</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="childAge">Age *</Label>
                <Input
                  id="childAge"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  placeholder="Child's age"
                  min="5"
                  max="18"
                />
              </div>
              <div>
                <Label htmlFor="childSchool">School</Label>
                <Input
                  id="childSchool"
                  value={formData.school}
                  onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                  placeholder="School name (optional)"
                />
              </div>
              <Button onClick={handleAddChild} className="w-full">
                Add Child
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {children.map((child) => (
          <Card key={child.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-kogidi-green rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg">{child.name}</CardTitle>
                  <p className="text-sm text-gray-600">{child.grade} • Age {child.age}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <School className="h-4 w-4 mr-2" />
                  {child.school}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  Added on {new Date(child.dateAdded).toLocaleDateString()}
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1">
                    View Progress
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => handleRemoveChild(child.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {children.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <User className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium mb-2">No children added yet</h3>
            <p className="text-gray-600 mb-4">Start by adding your first child to track their learning progress</p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Your First Child
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AddChildForm;
