import React,{useContext, useEffect, useState} from 'react'
import { PlayerContext } from '../context/PlayerContext'


const SongItem = ({name,image,desc,id}) => {

    const {playWithId, playlists, addSongToPlaylist} = useContext(PlayerContext)
    const [selectedPlaylist, setSelectedPlaylist] = useState(playlists[0]?.id || '')

    useEffect(() => {
        if (playlists.length > 0 && !selectedPlaylist) {
            setSelectedPlaylist(playlists[0].id)
        }
    }, [playlists, selectedPlaylist])

    const handleAdd = (e) => {
        e.stopPropagation();
        if (!selectedPlaylist && playlists.length > 0) {
            setSelectedPlaylist(playlists[0].id);
            addSongToPlaylist(playlists[0].id, id);
            return;
        }
        if (selectedPlaylist) {
            addSongToPlaylist(selectedPlaylist, id);
        } else {
            alert('Create a playlist first from the sidebar.');
        }
    }

    return (
        <div onClick={() => playWithId(id)} className='min-w-[180px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]'>
            <img className='rounded' src={image} alt="" />
            <p className='font-bold mt-2 mb-1'>{name}</p>
            <p className='text-slate-200 text-sm'>{desc}</p>
            <div className='mt-2 flex items-center gap-2' onClick={(e)=>e.stopPropagation()}>
                <select
                  value={selectedPlaylist}
                  onChange={(e)=>setSelectedPlaylist(e.target.value)}
                  className='bg-[#1f1f1f] text-xs p-1 rounded w-full'
                >
                    <option value=''>Select playlist</option>
                    {playlists.map((pl)=>(
                        <option key={pl.id} value={pl.id}>{pl.name}</option>
                    ))}
                </select>
                <button
                  onClick={handleAdd}
                  className='bg-white text-black text-xs px-2 py-1 rounded-full whitespace-nowrap'
                >
                  Add
                </button>
            </div>


        </div>
    )
}

export default SongItem