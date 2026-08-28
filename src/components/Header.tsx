import { Headphones, ArrowLeft, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { GENERAL_ROOMS } from "../config/rooms";

interface HeaderProps {
  roomId?: string;
}

export function Header({ roomId }: HeaderProps) {
  const navigate = useNavigate();
  const room = GENERAL_ROOMS.find((r) => r.id === roomId);

  return (
    <header className="w-full py-3 px-6 border-b border-border/50 bg-gradient-to-r from-background via-background to-background/95 backdrop-blur-xl fixed top-0 left-0 z-50 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-3">
        {roomId && (
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground"
            title="Geri dön"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <div className="relative">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/25">
            <Headphones className="h-5 w-5 text-white" />
          </div>
          <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-background animate-pulse" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            LaynexVoice
          </h1>
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Sparkles className="h-3 w-3" />
            {room ? room.name : "Sesli Sohbet"}
          </span>
        </div>
      </div>
    </header>
  );
}