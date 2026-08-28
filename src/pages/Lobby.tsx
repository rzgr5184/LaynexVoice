import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { useAuth } from "../context/AuthContext";
import { Headphones, AlertCircle, Sparkles, Users, Lock, Zap } from "lucide-react";
import { GENERAL_ROOMS } from "../config/rooms";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

export function Lobby() {
  const [displayName, setDisplayName] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [participantCounts, setParticipantCounts] = useState<Record<string, number>>({});
  const navigate = useNavigate();
  const { signIn } = useAuth();

  useEffect(() => {
    const unsubscribes = GENERAL_ROOMS.map((room) => {
      const roomRef = collection(db, "rooms", room.id, "participants");
      return onSnapshot(roomRef, (snapshot) => {
        setParticipantCounts((prev) => ({
          ...prev,
          [room.id]: snapshot.size,
        }));
      });
    });

    return () => unsubscribes.forEach((unsub) => unsub());
  }, []);

  const handleJoinRoom = async (roomId: string) => {
    if (!displayName.trim()) {
      setError("Lütfen isminizi girin");
      return;
    }
    setIsJoining(true);
    setError(null);
    try {
      await signIn(displayName);
      navigate(`/room/${roomId}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Bağlantı hatası, tekrar deneyin";
      setError(errorMessage);
      setIsJoining(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 space-y-8 animate-in fade-in duration-500 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10" />
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
      
      <div className="flex flex-col items-center space-y-6 text-center relative z-10">
        <div className="relative">
          <div className="p-5 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-2xl shadow-purple-500/30">
            <Headphones className="h-14 w-14 text-white" />
          </div>
          <div className="absolute -top-2 -right-2 h-5 w-5 bg-green-500 rounded-full border-4 border-background animate-pulse" />
        </div>
        <div>
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            LaynexVoice
          </h1>
          <p className="text-muted-foreground max-w-md mt-3 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-400" />
            Sesli Sohbet Platformu
          </p>
        </div>
        
        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary/50 rounded-full text-xs text-muted-foreground border border-border/50">
            <Lock className="h-3 w-3 text-green-400" /> Özel P2P
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary/50 rounded-full text-xs text-muted-foreground border border-border/50">
            <Zap className="h-3 w-3 text-yellow-400" /> Düşük Gecikme
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary/50 rounded-full text-xs text-muted-foreground border border-border/50">
            <Users className="h-3 w-3 text-blue-400" /> Çoklu Katılımcı
          </div>
        </div>
      </div>

      {/* Name Input */}
      <div className="w-full max-w-sm space-y-4 bg-secondary/40 p-6 rounded-2xl border border-border/50 backdrop-blur-xl shadow-2xl relative z-10">
        {error && (
          <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            İsmin
          </label>
          <Input
            placeholder="Ismini gir..."
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            disabled={isJoining}
          />
        </div>
      </div>

      {/* Room Cards */}
      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
        {GENERAL_ROOMS.map((room) => (
          <button
            key={room.id}
            onClick={() => handleJoinRoom(room.id)}
            disabled={!displayName.trim() || isJoining}
            className="group relative overflow-hidden rounded-2xl border border-border/50 bg-secondary/40 p-6 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:border-purple-500/50 hover:shadow-purple-500/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 flex flex-col items-center text-center space-y-3">
              <span className="text-4xl">{room.icon}</span>
              <h3 className="text-xl font-bold text-foreground">{room.name}</h3>
              <p className="text-sm text-muted-foreground">{room.description}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                <span>{participantCounts[room.id] || 0} kişi</span>
              </div>
              <div className={`w-full py-2 rounded-lg bg-gradient-to-r ${room.color} text-white font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                {isJoining ? "Bağlanıyor..." : "Katıl →"}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <p className="text-xs text-muted-foreground/60">
          LaynexVoice · Sesli Sohbet Platformu
        </p>
      </div>
    </div>
  );
}