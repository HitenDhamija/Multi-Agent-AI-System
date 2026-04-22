import React from 'react';
import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

interface NewChatButtonProps {
  collapsed: boolean;
  onClick: () => void;
}

const NewChatButton: React.FC<NewChatButtonProps> = ({ collapsed, onClick }) => {
  return (
    <Button
      type="primary"
      onClick={onClick}
      icon={<PlusOutlined />}
      style={{ 
        margin: "16px",
        width: collapsed ? "40px" : "calc(100% - 32px)",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        border: "none"
      }}
      shape={collapsed ? "circle" : "round"}
      className="font-semibold shadow-md hover:shadow-lg transition-all"
    >
      {!collapsed && "✨ NEW CHAT"}
    </Button>
  );
};

export default NewChatButton;