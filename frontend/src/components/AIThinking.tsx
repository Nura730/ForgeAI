export default function AIThinking() {
  return (
    <div className="flex gap-2 items-center">
      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce delay-100"></div>
      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce delay-200"></div>

      <span className="text-gray-400 ml-2">
        ForgeAI is generating...
      </span>
    </div>
  );
}