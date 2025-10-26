import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Movie } from '../types';

interface Program {
  title: string;
  start: Date;
  end: Date;
  description: string;
}

const MOCK_PROGRAM_TITLES = [
  "Jornal Nacional", "Sessão da Tarde: A Lagoa Azul", "Futebol Ao Vivo", "Novela: Avenida Brasil", 
  "Filme de Ação: Duro de Matar", "Desenho Animado: Pica-Pau", "Programa de Auditório", 
  "Documentário: Vida Selvagem", "MasterChef: A Grande Final", "The Voice Brasil", "Globo Repórter"
];
const MOCK_DESCRIPTIONS = "Descrição do programa não disponível. Aproveite a emoção de assistir a este título da nossa vasta coleção.";

const generateMockSchedule = (channelId: string, date: Date): Program[] => {
  const schedule: Program[] = [];
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  let currentTime = new Date(startOfDay);

  while (currentTime.getDate() === startOfDay.getDate()) {
    const durationMinutes = [30, 60, 90, 120][Math.floor(Math.random() * 4)];
    const endTime = new Date(currentTime.getTime() + durationMinutes * 60000);

    // Use channelId to seed the random choice for consistency
    const titleIndex = (parseInt(channelId.slice(0, 2), 10) + (currentTime.getHours() * 2)) % MOCK_PROGRAM_TITLES.length;

    schedule.push({
      title: MOCK_PROGRAM_TITLES[titleIndex],
      start: new Date(currentTime),
      end: endTime,
      description: MOCK_DESCRIPTIONS,
    });
    currentTime = endTime;
  }
  return schedule;
};

const EPGPage: React.FC<{ channels: Movie[], onPlayChannel: (channel: Movie) => void }> = ({ channels, onPlayChannel }) => {
  const [selectedChannelIndex, setSelectedChannelIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [schedule, setSchedule] = useState<Record<string, Record<string, Program[]>>>({});
  const [now, setNow] = useState(new Date());
  const [scheduledPrograms, setScheduledPrograms] = useState<Set<string>>(new Set());

  const selectedChannel = useMemo(() => channels[selectedChannelIndex], [channels, selectedChannelIndex]);
  const todayRef = useRef<HTMLButtonElement>(null);
  
  const dates = useMemo(() => {
    const d = [];
    const today = new Date();
    today.setHours(0,0,0,0);
    for (let i = -3; i <= 3; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        d.push(date);
    }
    return d;
  }, []);

  useEffect(() => {
    const newSchedule: Record<string, Record<string, Program[]>> = {};
    for (const channel of channels) {
      newSchedule[channel.id] = {};
      for (const date of dates) {
        newSchedule[channel.id][date.toISOString().split('T')[0]] = generateMockSchedule(channel.id, date);
      }
    }
    setSchedule(newSchedule);
  }, [channels, dates]);
  
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);
  
  const formatTime = (date: Date) => date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  }

  const handleScheduleReminder = async (program: Program) => {
    if (!('Notification' in window)) {
      alert('Este navegador não suporta notificações.');
      return;
    }

    if (Notification.permission === 'denied') {
      alert('As notificações estão bloqueadas. Por favor, habilite-as nas configurações do seu navegador.');
      return;
    }

    if (Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert('Permissão para notificações não concedida.');
        return;
      }
    }
    
    const delay = program.start.getTime() - new Date().getTime();
    const programId = program.title + program.start.toISOString();

    if (delay > 0) {
      setTimeout(() => {
        new Notification('Lembrete de Programa', {
          body: `'${program.title}' está começando agora no canal ${selectedChannel.title}!`,
          icon: selectedChannel.logoUrl,
        });
      }, delay);
      
      setScheduledPrograms(prev => new Set(prev).add(programId));
      alert(`Lembrete definido para "${program.title}" às ${formatTime(program.start)}!`);
    } else {
      alert('Este programa já começou ou terminou.');
    }
  };


  const selectedSchedule = schedule[selectedChannel?.id]?.[selectedDate.toISOString().split('T')[0]] || [];
  
  const currentProgram = selectedSchedule.find(p => now >= p.start && now < p.end);
  const selectedProgram = currentProgram || selectedSchedule.find(p => p.start > now) || selectedSchedule[selectedSchedule.length-1];

  return (
    <div className="h-screen bg-[#0E0E0E] text-gray-300 flex overflow-hidden font-sans">
        {/* Left Column: Channels */}
        <div className="w-[300px] flex-shrink-0 bg-black/20 flex flex-col">
            <div className="p-4 border-b border-gray-800">
                <h2 className="text-lg font-bold text-red-500 uppercase tracking-widest">Período da prova</h2>
                <p className="text-xs text-gray-500">43/68</p>
            </div>
            <div className="flex-grow overflow-y-auto scrollbar-hide">
                <ul>
                    {channels.map((channel, index) => (
                        <li key={channel.id}>
                            <button onClick={() => setSelectedChannelIndex(index)} className={`w-full text-left p-3 flex items-center space-x-4 transition-colors duration-200 ${selectedChannelIndex === index ? 'bg-red-700/80 text-white' : 'hover:bg-gray-800/50'}`}>
                                <span className="w-8 text-right font-mono text-sm">{index + 100}</span>
                                <img src={channel.logoUrl} alt={channel.title} className="w-10 h-10 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden') }}/>
                                <span className="hidden font-bold text-lg">{channel.title}</span>
                                <span className="font-bold text-sm tracking-wider">{channel.title}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {/* Middle + Right Columns */}
        <div className="flex-grow flex">
            {/* Middle Column: Dates */}
            <div className="w-[100px] flex-shrink-0 bg-black/10 flex flex-col items-center py-4 border-l border-r border-gray-800">
                <div className="text-center mb-4">
                    <p className="text-sm font-bold tracking-widest">OCT</p>
                </div>
                <div className="overflow-y-auto scrollbar-hide w-full flex flex-col items-center space-y-2">
                    {dates.map((date, index) => (
                        <button 
                            key={index} 
                            ref={isToday(date) ? todayRef : null}
                            onClick={() => setSelectedDate(date)}
                            className={`flex flex-col items-center justify-center w-16 h-16 rounded-lg text-center transition-colors duration-200 ${isToday(date) ? 'bg-red-700 text-white' : 'hover:bg-gray-800/50'}`}
                        >
                            <span className="text-2xl font-bold">{date.getDate()}</span>
                            <span className="text-xs font-semibold uppercase">{date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Right Column: Program Guide */}
            <div className="flex-grow flex flex-col p-6">
                {selectedProgram && (
                    <div className="flex-shrink-0 mb-6">
                        <p className="text-sm text-gray-400">Duración: {formatTime(selectedProgram.start)} - {formatTime(selectedProgram.end)}</p>
                        <h3 className="text-xl font-bold text-white mt-1 cursor-pointer hover:text-red-500" onClick={() => onPlayChannel(selectedChannel)}>Programa: {selectedProgram.title}</h3>
                        <p className="text-sm text-gray-500 mt-2">Descripción:</p>
                        <p className="text-sm text-gray-400">{selectedProgram.description}</p>
                    </div>
                )}
                <div className="flex-grow overflow-y-auto scrollbar-hide pr-4 -mr-4">
                    <ul className="space-y-1">
                       {selectedSchedule.map((program, index) => {
                           const isCurrent = now >= program.start && now < program.end;
                           const isPast = now >= program.end;
                           const programId = program.title + program.start.toISOString();
                           const isScheduled = scheduledPrograms.has(programId);

                           return (
                                <li key={index}>
                                    <div className={`p-4 rounded-md transition-colors duration-200 flex justify-between items-center ${isCurrent ? 'bg-red-700/90 text-white' : 'bg-transparent hover:bg-gray-800/40'}`}>
                                        <div>
                                            <p className={`font-mono text-sm ${isCurrent ? 'text-white' : 'text-gray-400'}`}>{formatTime(program.start)} - {formatTime(program.end)}</p>
                                            <p className={`font-semibold mt-1 ${isCurrent ? 'text-white' : 'text-gray-200'}`}>{program.title}</p>
                                        </div>
                                        {isCurrent ? (
                                            <div className="flex items-center space-x-2">
                                                <span className="text-xs font-bold uppercase">Reproduzindo</span>
                                                <button className="px-3 py-1 bg-gray-300 text-black text-xs font-bold rounded-md hover:bg-white">Reprisar</button>
                                            </div>
                                        ) : !isPast && (
                                            <button 
                                                onClick={() => handleScheduleReminder(program)}
                                                disabled={isScheduled}
                                                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${isScheduled ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-red-800 text-white hover:bg-red-700'}`}
                                            >
                                                {isScheduled ? 'Programado' : 'Programar'}
                                            </button>
                                        )}
                                    </div>
                                </li>
                           );
                        })}
                    </ul>
                </div>
            </div>
        </div>
    </div>
  );
};

export default EPGPage;