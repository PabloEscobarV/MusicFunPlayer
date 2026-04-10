/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   App.tsx                                            :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: Pablo Escobar <sataniv.rider@gmail.com>    +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/03/25 22:14:44 by Pablo Escob       #+#    #+#             */
/*   Updated: 2026/04/11 00:29:04 by Pablo Escob      ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import type { dataArray } from './types'

function setTrackStyle(track: dataArray, userSelectedId : string | null)
{
  if (track.id === userSelectedId)
    return "track-base " + "track-selected";
  return "track-base " + "track-default";
}

function GetLiElement({ track, selectedId, setSelectedId }: {
                        track: dataArray,
                        selectedId: string | null,
                        setSelectedId: React.Dispatch<React.SetStateAction<string | null>> })
{
  return (
    <li key = { track.id }
        onClick = { (() => setSelectedId(selectedId === track.id ? "" : track.id)) }
        className = { setTrackStyle(track, selectedId) }>
      <div> { track.attributes.title }</div>
      <audio src = { track.attributes.attachments[0].url } controls></audio>
    </li>
  )
}

function RenderTrackList({ tracks }: { tracks: dataArray[] })
{
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return (
    <ul className="tracks-list">
    {
      tracks.map((track) =>
      {
        return (
          <GetLiElement track = { track }
                        selectedId= { selectedId }
                        setSelectedId = { setSelectedId }
          />
        )
      })
    }
    </ul>
  )
}

function RenderTracksCard({ tracks }: { tracks: dataArray[] })
{
  return (
    <>
      <div style={ { display: "flex", gap: "12px" } }>
        <RenderTrackList tracks = { tracks }/>
        <div>
          <h3>Track details</h3>
        </div>
      </div>
    </>
    )
}

function getContent(tracks: dataArray[] | null)
{
  if (!tracks) return <p>Loading ...</p>;
  if (!tracks.length) return <p>No tracks found</p>;
  return <RenderTracksCard tracks = {tracks}/>;
}

function App() {
  const [tracks, setTracks] = useState<dataArray[] | null>(null);

  useEffect(() => {
    fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
      headers: { 'api-key': 'e30c63de-3d2d-486d-92a8-8e637642beb6' }
    }).then(response => response.json()).then(json => setTracks(json.data))
  }, [])
  return (
    <>
      <h1>Music player</h1>
      { getContent(tracks) }
    </>
  )
}

export { App }
