import { createContext, useEffect, useRef, useState } from 'react'
import { songsData } from '../assets/assets'

export const PlayerContext = createContext()

const PlayerContextProvider = (props) =>{

    const audioRef = useRef();
    const seekBg= useRef();
    const seekBar= useRef();

    const [track,setTrack] = useState(songsData[0]);
    const [playlists, setPlaylists] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [playStatus,setPlayStatus] = useState(false);
    const [time,setTime] = useState({
        currentTime:{
            second:0,
            minute:0
        },
        totalTime:{
            second:0,
            minute:0
        }
    })

    const play = () =>{
        audioRef.current.play();
        setPlayStatus(true);
    
    }

    const pause =() =>{
        audioRef.current.pause();
        setPlayStatus(false);
    }

    const playWithId = async (id) => {
        await setTrack(songsData[id]);
        await audioRef.current.play();
        setPlayStatus(true);

    }

    const previous = async () => {
        if (track.id>0){
            await setTrack(songsData[track.id-1]);
            await audioRef.current.play();
            setPlayStatus(true);

        }
    }

    const next = async () => {
        if (track.id < songsData.length-1){
            await setTrack(songsData[track.id+1]);
            await audioRef.current.play();
            setPlayStatus(true);

        }
    }

    const seekSong = async (e) => {
        audioRef.current.currentTime= ((e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration)
        

    }

    const createPlaylist = (name) => {
        const trimmedName = name?.trim();
        const finalName = trimmedName || `My Playlist ${playlists.length + 1}`;
        const newPlaylist = {
            id: `${Date.now()}-${Math.random().toString(16).slice(2,8)}`,
            name: finalName,
            songs: []
        };
        setPlaylists((prev) => [...prev, newPlaylist]);
        return newPlaylist.id;
    };

    const addSongToPlaylist = (playlistId, songId) => {
        setPlaylists((prev) =>
            prev.map((pl) =>
                pl.id === playlistId && !pl.songs.includes(songId)
                    ? { ...pl, songs: [...pl.songs, songId] }
                    : pl
            )
        );
    };

    const removeSongFromPlaylist = (playlistId, songId) => {
        setPlaylists((prev) =>
            prev.map((pl) =>
                pl.id === playlistId
                    ? { ...pl, songs: pl.songs.filter((id) => id !== songId) }
                    : pl
            )
        );
    };

    const deletePlaylist = (playlistId) => {
        setPlaylists((prev) => prev.filter((pl) => pl.id !== playlistId));
    };

    useEffect(()=>{
        setTimeout(()=>{
            audioRef.current.ontimeupdate =  () =>{
                seekBar.current.style.width = (Math.floor(audioRef.current.currentTime/audioRef.current.duration*100)) +"%";
                setTime({
                    currentTime:{
                        second: Math.floor(audioRef.current.currentTime%60),
                        minute: Math.floor(audioRef.current.currentTime/60)
                    },
                    totalTime:{
                        second: Math.floor(audioRef.current.duration%60),
                        minute: Math.floor(audioRef.current.duration/60)
                    }
                })
            }

        },1000);

    },[audioRef])
    
    const contextValue = {

        
        audioRef,
        seekBar,
        seekBg,
        track,
        setTrack,
        playStatus,
        setPlayStatus,
        time,
        setTime,
        play,
        pause,
        playWithId,
        previous,
        next,
        seekSong,
        playlists,
        createPlaylist,
        addSongToPlaylist,
        removeSongFromPlaylist,
        deletePlaylist,
        searchTerm,
        setSearchTerm

    }

    return (
        <PlayerContext.Provider value={contextValue}>
            {props.children}
        </PlayerContext.Provider>
    )
}

export default PlayerContextProvider;

