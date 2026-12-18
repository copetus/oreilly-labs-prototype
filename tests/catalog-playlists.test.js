import test from 'node:test';
import assert from 'node:assert/strict';
import {readPlaylists,addToPlaylists,listPlaylists,createPlaylist} from '../src/catalog-playlists.js';
const memory=()=>{let value=null;return {getItem:()=>value,setItem:(_,next)=>{value=next;}};};
test('playlist additions persist across reads, preserve other memberships and avoid duplicates',()=>{
  const storage=memory();
  addToPlaylists(storage,'azure-blob-sas',['learning-next','cloud-practice']);
  addToPlaylists(storage,'tensorflow',['coding-practice']);
  addToPlaylists(storage,'azure-blob-sas',['cloud-practice']);
  assert.deepEqual(readPlaylists(storage),{'learning-next':['azure-blob-sas'],'cloud-practice':['azure-blob-sas'],'coding-practice':['tensorflow']});
});
test('malformed saved playlists recover and storage write failures propagate',()=>{
  const storage=memory();storage.setItem('', '{broken');
  assert.deepEqual(readPlaylists(storage),{'learning-next':[],'cloud-practice':[],'coding-practice':[]});
  assert.throws(()=>addToPlaylists({getItem:()=>null,setItem:()=>{throw Error('unavailable');}},'tensorflow',['learning-next']));
});

test('custom playlists survive additions and reject empty or duplicate names',()=>{
  const storage=memory();
  addToPlaylists(storage,'tensorflow',['learning-next']);
  const created=createPlaylist(storage,'  Data skills  ');
  assert.equal(created.name,'Data skills');
  assert.ok(listPlaylists(storage).some(item=>item.id===created.id));
  addToPlaylists(storage,'tensorflow',[created.id]);
  assert.deepEqual(readPlaylists(storage)[created.id],['tensorflow']);
  assert.deepEqual(readPlaylists(storage)['learning-next'],['tensorflow']);
  assert.ok(listPlaylists(storage).some(item=>item.id===created.id));
  assert.throws(()=>createPlaylist(storage,'data SKILLS'),/already exists/);
  assert.throws(()=>createPlaylist(storage,' '),/Enter a playlist name/);
});
