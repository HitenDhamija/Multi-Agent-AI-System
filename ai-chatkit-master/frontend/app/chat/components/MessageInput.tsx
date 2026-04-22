import React from "react";
import { Button, Input } from "antd";

interface MessageInputProps {
  input: string;
  setInput: (value: string) => void;
  handleSend: () => void;
  isStreaming: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ input, setInput, handleSend, isStreaming }) => {
  return (
    <div className="p-4 border-t border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="flex gap-2 items-center">
        <Input.TextArea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything... 💭"
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          //ctrl + enter 换行
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.ctrlKey) {
              e.preventDefault();
              setInput(input + "\n");
            }
          }}
          disabled={isStreaming}
          className="flex-1 min-h-[80px] p-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-purple-500 transition-colors shadow-sm"
          autoSize={{ minRows: 3, maxRows: 5 }}
        />
        <Button
          type="primary"
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white h-24 px-6 rounded-lg transition-all font-semibold shadow-lg hover:shadow-xl"
          onClick={handleSend}
          disabled={!input.trim() || isStreaming}
        >
          {isStreaming ? "⏳ generating..." : "✈️ send"}
        </Button>
      </div>
    </div>
  );
};

export default MessageInput;