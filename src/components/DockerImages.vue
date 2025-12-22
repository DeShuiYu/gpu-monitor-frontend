<script setup lang="ts">
import type {IDockerImage} from "../types/docker.ts";
import {formatBytes, formatJson, timestampToDateTime} from "../utils.ts";

const props = defineProps<{
  images: IDockerImage[]
}>()
</script>

<template>
  <div class="overflow-x-auto max-h-[calc(70vh)]">
    <table class="table table-pin-rows">
      <!-- head -->
      <thead>
      <tr>
        <th></th>
        <th class="text-center">Id</th>
        <th class="text-center">PId</th>
        <th class="text-center">Size</th>
        <th class="text-center">Shared Size</th>
        <th class="text-center">Containers</th>
        <th class="text-center">Created</th>
        <th class="text-center" >Repo Tags</th>
        <th class="text-center">Repo Digests</th>
        <th class="text-center" >Labels</th>
        <th class="text-center">Descriptor</th>
        <th class="text-center" >Manifests</th>
      </tr>
      </thead>

      <tbody v-if="props.images.length>0">
      <template v-for="(item, key) in props.images" :key="key">
        <tr
            class="hover:bg-base-300"
        >
          <th class="text-center">{{ key }}</th>
          <td class="text-center">
            <label :for="'id-' + key" class="cursor-pointer">{{ item.id.slice(0,12)}}</label>
          </td>
          <td class="text-center">
            <label :for="'pid-' + key" class="cursor-pointer">{{ item.parent_id.slice(0,12)}}</label>
          </td>
          <td class="text-center">{{ formatBytes(item.size) }}</td>
          <td class="text-center">{{ item.shared_size }}</td>
          <td class="text-center">{{ item.containers }}</td>
          <td class="text-sm text-center min-w-30">{{ timestampToDateTime(item.created, false) }}</td>
          <!-- Repo Tags -->
          <td class="text-left">
            <label :for="'repo-tags-' + key" class="cursor-pointer">
<!--              {{ item.repo_tags?.[0] || '<none>' }}-->
<!--              <span v-if="item.repo_tags && item.repo_tags.length > 1" class="text-xs opacity-70 text-green-500">-->
<!--                  (+{{ item.repo_tags.length - 1 }})-->
<!--                </span>-->
              <ul class="list">
                <li v-for="(u,k) in item.repo_tags"
                    :key="k"
                    class=" min-w-60 flex items-start gap-2"
                >
                  <!-- 绿色圆点：固定大小，稍微上移与文字基线对齐 -->
                  <div class="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-green-500"></div>

                  <!-- 标签文字：允许换行 -->
                  <span class="flex-1 break-words">{{ u }}</span>

                </li>
              </ul>
            </label>
          </td>

          <!-- Repo Digests -->
          <td class="text-center">
            <label :for="'repo-digests-' + key" class="cursor-pointer">
              {{ item.repo_digests?.[0] ? item.repo_digests[0].split('@')[1]?.slice(0, 12) : '<none>' }}
              <span v-if="item.repo_digests && item.repo_digests.length > 1" class="text-xs opacity-70 text-green-500">
                  (+{{ item.repo_digests.length - 1 }})
                </span>
            </label>
          </td>

          <!-- Labels -->
          <td class="text-center">
            <label :for="'labels-' + key" class="cursor-pointer">
              {{ item.labels && Object.keys(item.labels).length > 0 ? Object.keys(item.labels).length : '<none>' }}
            </label>
          </td>


          <td class="text-center">
            <label :for="'descriptor-' + key" class="cursor-pointer">
              {{ item.descriptor ?  Object.keys(item.descriptor).length : '<none>' }}
            </label>
          </td>
          <!-- Manifests -->
          <td class="text-center">
            <label :for="'manifests-' + key" class="cursor-pointer">
              {{ item.manifests ? item.manifests.length : '<none>' }}
            </label>
          </td>
        </tr>

        <!-- 统一的互斥展开区域（使用 radio 实现互斥） -->
        <tr>
          <td colspan="13" class="p-0">
            <!-- 隐藏的 radio 组，name 相同实现互斥 -->
            <input type="radio" :name="'detail-group-' + key" :id="'none-' + key" class="hidden" checked />
            <input type="radio" :name="'detail-group-' + key" :id="'id-' + key" class="hidden peer/id" />
            <input type="radio" :name="'detail-group-' + key" :id="'pid-' + key" class="hidden peer/pid" />
            <input type="radio" :name="'detail-group-' + key" :id="'repo-tags-' + key" class="hidden peer/repo-tags" />
            <input type="radio" :name="'detail-group-' + key" :id="'repo-digests-' + key" class="hidden peer/repo-digests" />
            <input type="radio" :name="'detail-group-' + key" :id="'labels-' + key" class="hidden peer/labels" />
            <input type="radio" :name="'detail-group-' + key" :id="'descriptor-' + key" class="hidden peer/descriptor" />
            <input type="radio" :name="'detail-group-' + key" :id="'manifests-' + key" class="hidden peer/manifests" />


            <!-- id 内容 -->
            <div class="hidden peer-checked/id:block bg-base-200 p-4 border-t border-base-300">
              <div class="flex justify-between items-center mb-2">
                <h4 class="font-bold">ID</h4>
                <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
              </div>
              <pre v-if="item.id"
                   class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ formatJson(item.id) }}
                </pre>
              <p v-else class="text-sm opacity-70 pl-4">No ID</p>
            </div>

            <!-- pid 内容 -->
            <div class="hidden peer-checked/pid:block bg-base-200 p-4 border-t border-base-300">
              <div class="flex justify-between items-center mb-2">
                <h4 class="font-bold">PID</h4>
                <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
              </div>
              <pre v-if="item.parent_id"
                   class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ formatJson(item.parent_id) }}
                </pre>
              <p v-else class="text-sm opacity-70 pl-4">No PID</p>
            </div>

            <!-- Repo Tags 内容 -->
            <div class="hidden peer-checked/repo-tags:block bg-base-200 p-4 border-t border-base-300">
              <div class="flex justify-between items-center mb-2">
                <h4 class="font-bold">Repo Tags</h4>
                <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
              </div>
              <pre v-if="item.repo_tags && item.repo_tags.length > 0"
                   class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ formatJson(item.repo_tags) }}
                </pre>
              <p v-else class="text-sm opacity-70 pl-4">No Repo Tags</p>
            </div>

            <!-- Repo Digests 内容 -->
            <div class="hidden peer-checked/repo-digests:block bg-base-200 p-4 border-t border-base-300">
              <div class="flex justify-between items-center mb-2">
                <h4 class="font-bold">Repo Digests</h4>
                <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
              </div>
              <pre v-if="item.repo_digests && item.repo_digests.length > 0"
                   class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ formatJson(item.repo_digests) }}
                </pre>
              <p v-else class="text-sm opacity-70 pl-4">No Repo Digests</p>
            </div>

            <!-- Labels 内容 -->
            <div class="hidden peer-checked/labels:block bg-base-200 p-4 border-t border-base-300">
              <div class="flex justify-between items-center mb-2">
                <h4 class="font-bold">Labels</h4>
                <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
              </div>
              <pre v-if="item.labels && Object.keys(item.labels).length > 0"
                   class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">{{JSON.stringify(Object.fromEntries(Object.entries(item.labels||{}).sort(([a],[b])=>a.localeCompare(b))),null,2)}}</pre>
              <!--{{ formatJson(item.labels) }}-->
              <p v-else class="text-sm opacity-70 pl-4">No Labels</p>
            </div>


            <!-- descriptor 内容 -->
            <div class="hidden peer-checked/descriptor:block bg-base-200 p-4 border-t border-base-300">
              <div class="flex justify-between items-center mb-2">
                <h4 class="font-bold">Descriptor</h4>
                <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
              </div>
              <pre v-if="item.labels && Object.keys(item.labels).length > 0"
                   class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">{{JSON.stringify(Object.fromEntries(Object.entries(item.descriptor||{}).sort(([a],[b])=>a.localeCompare(b))),null,2)}}</pre>
              <!--{{ formatJson(item.labels) }}-->
              <p v-else class="text-sm opacity-70 pl-4">No Labels</p>
            </div>

            <!-- Manifests 内容 -->
            <div class="hidden peer-checked/manifests:block bg-base-200 p-4 border-t border-base-300">
              <div class="flex justify-between items-center mb-2">
                <h4 class="font-bold">Manifests</h4>
                <label :for="'none-' + key" class="btn btn-sm btn-ghost">Close</label>
              </div>
              <pre v-if="item.manifests"
                   class="bg-base-100 p-4 rounded-lg text-xs font-mono overflow-x-auto whitespace-pre-wrap break-words">
{{ formatJson(item.manifests) }}
                </pre>
              <p v-else class="text-sm opacity-70 pl-4">No Manifests</p>
            </div>
          </td>
        </tr>
      </template>
      </tbody>
      <tbody v-else>
      <tr>
        <td colspan="13" class="text-center">No Images found, Please Wait...</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>

</style>