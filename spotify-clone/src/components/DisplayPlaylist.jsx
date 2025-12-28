import React, { useContext, useMemo } from 'react'
import Navbar from './Navbar'
import { useParams, useNavigate } from 'react-router-dom'
import { PlayerContext } from '../context/PlayerContext'
import { songsData, assets } from '../assets/assets'

const DisplayPlaylist = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { playlists, playWithId, removeSongFromPlaylist } = useContext(PlayerContext)

  const playlist = useMemo(() => playlists.find((pl) => pl.id === id), [playlists, id])
  const songs = useMemo(
    () => (playlist ? songsData.filter((song) => playlist.songs.includes(song.id)) : []),
    [playlist]
  )

  if (!playlist) {
    return (
      <div className='text-white p-4'>
        <Navbar />
        <div className='mt-10'>
          <p className='text-lg font-semibold mb-4'>Playlist not found</p>
          <button
            onClick={() => navigate('/home')}
            className='px-4 py-2 bg-white text-black rounded-full text-sm'
          >
            Go back
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <div className='mt-4 flex gap-8 flex-col md:flex-row md:items-end'>
        <div className='w-48 h-48 bg-[#242424] rounded flex items-center justify-center text-4xl font-bold'>
          {playlist.name[0]?.toUpperCase() || 'P'}
        </div>
        <div className='flex flex-col'>
          <p>Playlist</p>
          <h2 className='text-5xl font-bold mb-4 md:text-7xl'>{playlist.name}</h2>
          <h4>{songs.length} song{songs.length === 1 ? '' : 's'}</h4>
          <p className='mt-1'>
            <img className='inline-block w-5' src={assets.spotify_logo} alt='' />
            <b> You</b>
            .<b> {songs.length} tracks</b>
          </p>
        </div>
      </div>
      <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]'>
        <p>
          <b className='mr-4'>#</b>Title
        </p>
        <p>Album</p>
        <p className='hidden sm:block'>Actions</p>
        <img className='m-auto w-4' src={assets.clock_icon} alt='' />
      </div>
      <hr />
      {songs.length === 0 && (
        <p className='text-[#a7a7a7] mt-6'>No songs yet. Add some from Home.</p>
      )}
      {songs.map((item, index) => (
        <div
          key={item.id}
          className='grid grid-cols-3 sm:grid-cols-4 gap-2 p-2 items-center text-[#a7a7a7] hover:bg-[#ffffff2b]'
        >
          <div className='text-white cursor-pointer' onClick={() => playWithId(item.id)}>
            <b className='me-4 text-[#a7a7a7]'>{index + 1}</b>
            <img className='inline w-10 mr-5' src={item.image} alt='' />
            {item.name}
          </div>
          <p className='text-[15px]'>{playlist.name}</p>
          <div className='text-[15px] hidden sm:flex gap-2'>
            <button
              onClick={() => playWithId(item.id)}
              className='px-3 py-1 rounded-full bg-white text-black text-sm'
            >
              Play
            </button>
            <button
              onClick={() => removeSongFromPlaylist(playlist.id, item.id)}
              className='px-3 py-1 rounded-full bg-[#2f2f2f] text-sm'
            >
              Remove
            </button>
          </div>
          <p className='text-[15px] text-center'>{item.duration}</p>
        </div>
      ))}
    </>
  )
}

export default DisplayPlaylist

