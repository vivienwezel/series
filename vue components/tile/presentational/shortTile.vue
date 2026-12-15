<script lang="ts" setup>
import Icon from '../../icons/Icon.vue'
import Loading from "~/vue components/loading.vue";

interface Props {
  imageUrl: string;
  calculateTotalRuntime: Function;
  formatRuntime: Function;
  removeItemFromList: Function;
  moveShowToCompletedList: Function;
  moveShowToDroppedList: Function;
  moveShowToInProgressList: Function;
  completed?: boolean;
  dropped?: boolean;
  watchList?: boolean;
  inProgress?: boolean;
  completedData?: object | null;
  droppedData?: object | null;
  watchListData?: object | null;
  inProgressData?: object | null;
  isLoading?: boolean;
  activeListType?: string | null;
  activeData?: object | null;
  completedTotalRuntime?: number;
  currentPage?: number;
  totalResults?: number;
}

interface FanartResponse {
  tvbanner?: { url: string }[];
  tvposter?: { url: string }[];
}

const images = ref<Record<string, FanartResponse | null>>({});

const props = withDefaults(defineProps<Props>(), {
  completed: false,
  dropped: false,
  watchList: false,
  inProgress: false,
  completedData: null,
  droppedData: null,
  watchListData: null,
  inProgressData: null,
  isLoading: false,
  activeListType: null,
  activeData: null,
  completedTotalRuntime: 0,
  currentPage: 1,
  totalResults: 0,
})

async function fetchImageData(seriesId: string): Promise<FanartResponse | null> {
  try {
    return await $fetch<FanartResponse>('/api/fetchImages/fetchImages', {
      method: 'GET',
      query: {seriesId}
    });
  } catch (error) {
    console.error('Error fetching images:', error);
    return null;
  }
}

watch(() => props.activeData, async (data) => {
  if (!data?.results) return;
  for (const result of data.results) {
    if (!(result.id in images.value)) {
      images.value[result.id] = await fetchImageData(result.id);
    }
  }
}, {immediate: true});

</script>

<template>
  <div v-if="isLoading" class="list-tile__loading-container">
    <Loading/>
  </div>
  <div v-else-if="activeData" class="short-list-tile__wrapper">
    <div v-for="result in activeData?.results" :key="result.id">
      <div class="short-list-tile">
        <div class="short-list-tile__background-wrapper">
          <div class="short-list-tile__background"
               :style="{'background-image': 'url(' + images[result.id]?.tvbanner?.[0].url + ')', 'background-position': 'top', 'background-repeat': 'no-repeat', 'background-size': 'cover'}"
          ></div>
        </div>
        <div class="short-list-tile__content">
          <h3 class="short-list-tile__title">{{ result.name }} ({{
              result.details?.first_air_date.split('-')[0]
            }})</h3>
          <div class="short-list-tile__season-info">
            {{ result.details?.number_of_seasons }} Seasons / {{ result.details.number_of_episodes }} Episodes
          </div>
          <div class="short-list-tile__status">
            {{ result.details?.status }}
          </div>
          <div class="short-list-tile__genre">
            {{ result.details.genres.map(genre => genre.name).join(', ') }}
          </div>
          <div class="short-list-tile__move-buttons">
            <Icon name="settings"></Icon>
            <template
                v-if="activeListType === 'inProgress' || activeListType === 'watchList'">
              <button :aria-label="'Move ' + result.name + ' to completed list'"
                      class="short-list-tile__move-to-completed"
                      @click="moveShowToCompletedList(result.id)">
                <Icon aria-hidden="true" name="check_circle"></Icon>
              </button>
              <button :aria-label="'Move ' + result.name + ' to dropped list'"
                      class="short-list-tile__move-to-dropped"
                      @click="moveShowToDroppedList(result.id)">
                <Icon aria-hidden="true" name="cancel"></Icon>
              </button>
            </template>
            <template
                v-else-if="activeListType === 'completed' || activeListType === 'watchList' || activeListType === 'dropped'">
              <button :aria-label="'Move ' + result.name + ' back to in progress list'"
                      class="short-list-tile__move-to-inProgress"
                      @click="moveShowToInProgressList(result.id)">
                <Icon aria-hidden="true" name="play_circle"></Icon>
              </button>
            </template>
          </div>
          <div class="short-list-tile__remove-button">
            <button :aria-label="'Remove ' + result.name + ' from ' + activeListType"
                    class="short-list-tile__remove-button"
                    @click="removeItemFromList(activeListType, result.id)">
              <Icon aria-hidden="true" name="trash"></Icon>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<style lang="less" scoped>
.short-list-tile {
  display: flex;
  position: relative;
  flex-direction: row;
  background-color: #fff;
  height: 5rem;
  margin-bottom: 1rem;
  box-shadow: var(--tile-box-shadow);
  border-radius: var(--border-radius);

  &__background-wrapper {
    flex-basis: 50%;
  }

  &__background {
    position: absolute;
    top: 0;
    left: 0;
    width: 50%;
    height: 100%;
    z-index: 0;
    background-size: cover;
    background-position: center;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to right,
      transparent 0%,
      transparent 30%,
      rgba(255, 255, 255, 1) 100%);
      pointer-events: none;
    }
  }

  &__content {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    position: relative;
    z-index: 1;
    flex-basis: 50%;
  }

  &__img {
    object-fit: cover;
    width: 3rem;
    height: 100%;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
    border-radius: var(--border-radius) 0 0 var(--border-radius);
  }

  &__title {

  }

  &__wrapper {
    display: flex;
    flex-direction: column;
  }
}

</style>