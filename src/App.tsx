/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   App.tsx                                            :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: Pablo Escobar <sataniv.rider@gmail.com>    +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/03/25 22:14:44 by Pablo Escob       #+#    #+#             */
/*   Updated: 2026/04/12 21:56:36 by Pablo Escob      ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import type { dataArray } from './tracks_types'
import type { TrackData } from './track_type'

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
    <li onClick = { (() => setSelectedId(selectedId === track.id ? "" : track.id)) }
        className = { setTrackStyle(track, selectedId) }>
      <div> { track.attributes.title }</div>
      <audio src = { track.attributes.attachments[0].url } controls></audio>
    </li>
  )
}

function RenderTrackList({  tracks,  selectedId, setSelectedId }: {
                            tracks: dataArray[],
                            selectedId: string | null,
                            setSelectedId: React.Dispatch<React.SetStateAction<string | null>> })
{
  return (
    <ul className="tracks-list">
    {
      tracks.map((track) =>
      {
        return (
          <GetLiElement key = { track.id }
                        track = { track }
                        selectedId= { selectedId }
                        setSelectedId = { setSelectedId }
          />
        )
      })
    }
    </ul>
  )
}

function GetTrackText( selectedId: string | null,
                      setSelectedTrack: React.Dispatch<React.SetStateAction<TrackData | null>> )
{
  if (!selectedId) return;
  return (
    fetch(`https://musicfun.it-incubator.app/api/1.0/playlists/tracks/${selectedId}`, {
      headers: { 'api-key': 'e30c63de-3d2d-486d-92a8-8e637642beb6' }
    }).then(response => response.json()).then(json => setSelectedTrack(json.data))
  );
}

function GetTrackDetails({ selectedTrack }: { selectedTrack: TrackData | null })
{
  if (!selectedTrack) return <p>No details ...</p>;
  return (
    <div>
      <h4>{ selectedTrack.attributes.title }</h4>
      {
        selectedTrack.attributes.lyrics ?
        <p>{selectedTrack.attributes.lyrics}</p> :
        <p>No text</p> 
      }
    </div>
  );
}

function RenderTracksCard({ tracks }: { tracks: dataArray[] })
{
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<TrackData | null>(null);

  useEffect(() =>{ GetTrackText(selectedId, setSelectedTrack ) }, [selectedId]);
  return (
    <>
      <div style={ { display: "flex", gap: "12px" } }>
        <RenderTrackList tracks = { tracks }
                        selectedId = { selectedId }
                        setSelectedId = { setSelectedId } />
        <div>
          <h3>TrackData details: </h3>
          <GetTrackDetails selectedTrack = { selectedTrack } />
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
