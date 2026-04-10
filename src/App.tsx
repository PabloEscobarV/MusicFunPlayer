/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   App.tsx                                            :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: Pablo Escobar <sataniv.rider@gmail.com>    +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/03/25 22:14:44 by Pablo Escob       #+#    #+#             */
/*   Updated: 2026/04/08 22:28:21 by Pablo Escob      ###   ########.fr       */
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

function RenderTrackList({ tracks }: { tracks: dataArray[] })
{
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return (
    <>
       <ul className="tracks-list">
        {
          tracks.map((track) =>
          {
            return (
              <li key = { track.id }
                  onClick = { (() => setSelectedId(selectedId === track.id ? "" : track.id)) }
                  className = { setTrackStyle(track, selectedId) }>
                <div> { track.attributes.title } </div>
                <audio src = { track.attributes.attachments[0].url } controls></audio>
              </li>
            )
          })
        }
      </ul>
    </>
    )
}

function App() {
  let content = <p>Loading ...</p>;

  const [tracks, setTracks] = useState<dataArray[] | null>(null);
  useEffect(() => {
    fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks', {
      headers: { 'api-key': 'e30c63de-3d2d-486d-92a8-8e637642beb6' }
    }).then(response => response.json()).then(json => setTracks(json.data))
  }, [])
  if (tracks)
  {
    if (tracks.length === 0)
      content = <p>No tracks found</p>;
    else
      content = <RenderTrackList tracks = {tracks}/>;
  }
  return (
    <>
      <h1>Music player</h1>
      { content }
    </>
  )
}

export { App }
