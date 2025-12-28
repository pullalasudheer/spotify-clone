import React, { useContext, useMemo } from 'react'
import Navbar from './Navbar'
import { albumsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import { songsData } from '../assets/assets'
import SongItem from './SongItem'
import { PlayerContext } from '../context/PlayerContext'


const DisplayHome = () => {
    const { searchTerm } = useContext(PlayerContext)

    const filteredAlbums = useMemo(() => {
        if (!searchTerm.trim()) return albumsData
        return albumsData.filter((al) =>
            al.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [searchTerm])

    const filteredSongs = useMemo(() => {
        if (!searchTerm.trim()) return songsData
        return songsData.filter((song) =>
            song.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [searchTerm])

    const hasSearch = Boolean(searchTerm.trim())

    return(
        <>
        <Navbar />
        {hasSearch ? (
            <div className='m-4'>
                <h1 className='my-5 font-bold text-2xl'>Search results</h1>
                {filteredAlbums.length > 0 && (
                    <>
                        <h2 className='font-semibold mb-3'>Albums</h2>
                        <div className='flex overflow-auto mb-6'>
                            {filteredAlbums.map((item,index)=>(<AlbumItem key ={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))}
                        </div>
                    </>
                )}
                <h2 className='font-semibold mb-3'>Songs</h2>
                <div className='flex overflow-auto'>
                    {filteredSongs.length > 0 ? filteredSongs.map((item,index)=>(<SongItem key = {index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>)) : <p className='text-[#a7a7a7]'>No songs found</p>}
                </div>
            </div>
        ) : (
            <>
                <div className='mb-4'>
                    <h1 className='my-5 font-bold text-2xl'>Featured Charts</h1>
                    <div className='flex overflow-auto'>
                        {albumsData.map((item,index)=>(<AlbumItem key ={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))}
                    </div>
                </div>
                <div className='m-4'>
                    <h1 className='my-5 font-bold text-2xl'>Today's biggest hits</h1>
                    <div className='flex overflow-auto'>
                        {songsData.map((item,index)=>(<SongItem key = {index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>))}
                    </div>
                </div>
            </>
        )}
        </>
    )
}

export default DisplayHome