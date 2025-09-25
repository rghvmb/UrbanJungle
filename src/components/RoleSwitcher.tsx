import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Building2, User, RotateCw } from 'lucide-react';

const RoleSwitcher = () => {
  const { profile, switchRole } = useAuth();
  const { toast } = useToast();

  if (!profile) return null;

  const handleRoleSwitch = async () => {
    const newRole = profile.active_role === 'product_provider' ? 'product_user' : 'product_provider';
    
    try {
      await switchRole(newRole);
      toast({
        title: "Role switched successfully",
        description: `You are now a ${newRole.replace('_', ' ')}`,
      });
    } catch (error) {
      toast({
        title: "Failed to switch role",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const currentRoleIcon = profile.active_role === 'product_provider' ? Building2 : User;
  const CurrentIcon = currentRoleIcon;

  return (
    <div className="flex items-center gap-3">
      <Badge variant="secondary" className="flex items-center gap-2">
        <CurrentIcon className="h-4 w-4" />
        {profile.active_role === 'product_provider' ? 'Product Provider' : 'Product User'}
      </Badge>
      
      <Button
        variant="outline"
        size="sm"
        onClick={handleRoleSwitch}
        className="flex items-center gap-2"
      >
        <RotateCw className="h-4 w-4" />
        Switch Role
      </Button>
    </div>
  );
};

export default RoleSwitcher;