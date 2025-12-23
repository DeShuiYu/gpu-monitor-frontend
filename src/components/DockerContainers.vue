<script setup lang="ts">
import type {IDockerContainer} from "../types/docker.ts";
import {formatBytes, formatJson, timestampToDateTime} from "../utils.ts";

const props = defineProps<{
  containers: IDockerContainer[],
}>()

</script>

<template>
  <div class="overflow-x-auto max-h-[calc(70vh)]">
    <table class="table table-pin-rows">
      <thead>
      <tr>
        <th></th>
        <th class="text-center">Id</th>
        <th class="text-left">Names</th>
        <th class="text-center">Created</th>
        <th class="text-left">Image</th>
        <th class="text-center">Size Root Fs</th>
        <th class="text-center">Size Rw</th>
        <th class="text-center">State</th>
        <th class="text-center">Command</th>
        <th class="text-center">Status</th>


        <th class="text-center">Host Config</th>
        <th class="text-center">Labels</th>
        <th class="text-center">Mounts</th>

        <th class="text-center">Network Settings</th>
        <th class="text-center">Ports</th>

      </tr>
      </thead>
      <tbody v-if="props.containers.length>0">
        <template v-for="(item,key) in props.containers"
                  :key="key"
        >
          <tr
              class="hover:bg-base-300"
          >
            <td class="text-center">{{key}}</td>
            <td class="text-center">
              <label :for="'cid-' + key" class="cursor-pointer">
                {{ item.id.slice(0,12)}}
              </label>
            </td>
            <td class="text-left">
              <label :for="'name-' + key" class="cursor-pointer">
                {{ item.names?.[0]?.replace(/^\/+/, '') || '<none>' }}
                <span v-if="item.names && item.names.length > 1" class="text-xs opacity-70 text-green-500">
                  (+{{ item.names.length - 1 }})
                </span>
              </label>
            </td>
            <td class="text-center min-w-30">{{timestampToDateTime(item.created,false)}}</td>
            <td class="text-left">
              <label :for="'image-' + key" class="cursor-pointer">
                {{ item.image}}
              </label>
            </td>
            <td class="text-center">{{formatBytes(item.size_root_fs || 0)}}</td>
            <td class="text-center">{{formatBytes(item.size_rw || 0)}}</td>
            <td class="text-center">{{item.state}}</td>
            <td class="text-center">{{item.command}}</td>
            <td class="text-center">{{item.status}}</td>


            <td class="text-center">
              <label :for="'chostconfig-' + key" class="cursor-pointer">
                {{ item.host_config && Object.keys(item.host_config).length > 0 ? Object.keys(item.host_config).length : '<none>' }}
              </label>
            </td>
            <td class="text-center">
              <label :for="'clabels-' + key" class="cursor-pointer">
                {{ item.labels && Object.keys(item.labels).length > 0 ? Object.keys(item.labels).length : '<none>' }}
              </label>
            </td>
            <td class="text-center">
              <label :for="'cmounts-' + key" class="cursor-pointer">
                {{ item.mounts && Object.keys(item.mounts).length > 0 ? Object.keys(item.mounts).length : '<none>' }}
              </label>
            </td>

            <td class="text-center">
              <label :for="'cnetworksettings-' + key" class="cursor-pointer">
                {{ item.network_settings && Object.keys(item.network_settings).length > 0 ? Object.keys(item.network_settings).length : '<none>' }}
              </label>
            </td>
            <td class="text-center">
              <label :for="'cports-' + key" class="cursor-pointer">
                {{ item.ports && Object.keys(item.ports).length > 0 ? Object.keys(item.ports).length : '<none>' }}
              </label>
            </td>

          </tr>
          <tr >
              <td colspan="15" class="p-0">
                <input type="radio" :name="'detail-group-' + key" :id="'none-' + key" class="hidden" checked />
                <input type="radio" :name="'detail-group-' + key" :id="'cid-' + key" class="hidden peer/cid" />
                <input type="radio" :name="'detail-group-' + key" :id="'name-' + key" class="hidden peer/name" />
                <input type="radio" :name="'detail-group-' + key" :id="'image-' + key" class="hidden peer/image" />
                <input type="radio" :name="'detail-group-' + key" :id="'chostconfig-' + key" class="hidden peer/chostconfig" />
                <input type="radio" :name="'detail-group-' + key" :id="'clabels-' + key" class="hidden peer/clabels" />
                <input type="radio" :name="'detail-group-' + key" :id="'cmounts-' + key" class="hidden peer/cmounts" />
                <input type="radio" :name="'detail-group-' + key" :id="'cnetworksettings-' + key" class="hidden peer/cnetworksettings" />
                <input type="radio" :name="'detail-group-' + key" :id="'cports-' + key" class="hidden peer/cports" />

                <!-- id 内容 -->
                <div class="hidden peer-checked/cid:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">ID</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.id"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ item.id }}
                </pre>
                  <p v-else class="text-sm opacity-70 pl-4">No ID</p>
                </div>


                <!-- name 内容 -->
                <div class="hidden peer-checked/name:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">Name</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.names && item.names.length > 0"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ formatJson(item.names)}}
                </pre>
                  <p v-else class="text-sm opacity-70 pl-4">No Names</p>
                </div>


                <!-- image 内容 -->
                <div class="hidden peer-checked/image:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">Image Detail</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.image"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ formatJson({"image_name":item.image,"image_id":item.image_id,"image_manifest_descriptor":item.image_manifest_descriptor})}}
                </pre>
                  <p v-else class="text-sm opacity-70 pl-4">No Names</p>
                </div>

                <!-- host config 内容 -->
                <div class="hidden peer-checked/chostconfig:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">Host Config</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.host_config && Object.keys(item.host_config).length > 0"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">{{JSON.stringify(Object.fromEntries(Object.entries(item.host_config||{}).sort(([a],[b])=>a.localeCompare(b))),null,2)}}</pre>
                  <p v-else class="text-sm opacity-70 pl-4">No Host Config</p>
                </div>


                <!-- Labels 内容 -->
                <div class="hidden peer-checked/clabels:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">Labels</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.labels && Object.keys(item.labels).length > 0"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">{{JSON.stringify(Object.fromEntries(Object.entries(item.labels||{}).sort(([a],[b])=>a.localeCompare(b))),null,2)}}</pre>
                  <p v-else class="text-sm opacity-70 pl-4">No Labels</p>
                </div>

                <!-- mounts 内容 -->
                <div class="hidden peer-checked/cmounts:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">Mounts</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.mounts && Object.keys(item.mounts).length > 0"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">{{JSON.stringify(Object.fromEntries(Object.entries(item.mounts||{}).sort(([a],[b])=>a.localeCompare(b))),null,2)}}</pre>
                  <p v-else class="text-sm opacity-70 pl-4">No Mounts</p>
                </div>


                <!-- network settings 内容 -->
                <div class="hidden peer-checked/cnetworksettings:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">Network Settings</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.network_settings && Object.keys(item.network_settings).length > 0"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">{{JSON.stringify(Object.fromEntries(Object.entries(item.network_settings||{}).sort(([a],[b])=>a.localeCompare(b))),null,2)}}</pre>
                  <p v-else class="text-sm opacity-70 pl-4">No Network Settings</p>
                </div>


                <!-- ports 内容 -->
                <div class="hidden peer-checked/cports:block bg-base-200 p-4 border-t border-base-300">
                  <div class="flex justify-between items-center mb-2">
                    <h4 class="font-bold">Ports</h4>
                    <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
                  </div>
                  <pre v-if="item.ports && Object.keys(item.ports).length > 0"
                       class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">{{JSON.stringify(Object.fromEntries(Object.entries(item.ports||{}).sort(([a],[b])=>a.localeCompare(b))),null,2)}}</pre>
                  <p v-else class="text-sm opacity-70 pl-4">No Ports</p>
                </div>
              </td>
          </tr>
        </template>
      </tbody>
      <tbody v-else>
      <tr>
        <td colspan="15" class="text-center">No Containers found, Please Wait...</td>
      </tr>
      </tbody>
    </table>

  </div>
</template>

<style scoped>

</style>